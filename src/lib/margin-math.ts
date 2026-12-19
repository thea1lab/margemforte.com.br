/**
 * Pure calculation functions for margin computation.
 * Extracted from MarginCalculator for testability.
 */

export interface MarginInput {
  /** Price charged to client (BRL) */
  serviceValue: number;
  /** Sum of variable cost items (BRL) */
  variableCost: number;
  /** Total monthly fixed costs (BRL) */
  fixedCostMonthly: number;
  /** Number of jobs/services per month */
  jobsPerMonth: number;
  /** Desired margin percentage (0-100) */
  desiredMargin: number;
  /** Tax rate percentage (0-100) */
  taxRate: number;
}

export interface MarginResult {
  variableCost: number;
  fixedPerJob: number;
  totalCost: number;
  minimumPrice: number;
  maxDiscount: number;
  grossMargin: number;
  taxAmount: number;
  /** Total cost including taxes: totalCost + taxAmount */
  totalServiceCost: number;
  netMargin: number;
  status: "safe" | "warning" | "danger";
  message: string;
}

export function calculateMargin(input: MarginInput): MarginResult {
  const {
    serviceValue: svc,
    variableCost,
    fixedCostMonthly,
    jobsPerMonth,
    desiredMargin,
    taxRate,
  } = input;

  const jobs = Math.max(1, jobsPerMonth || 1);
  const fixedPerJob = fixedCostMonthly / jobs;
  const totalCost = variableCost + fixedPerJob;
  const clampedTaxRate = Math.min(100, Math.max(0, taxRate || 0));
  const taxAmount = svc * (clampedTaxRate / 100);
  const totalServiceCost = totalCost + taxAmount;
  const clampedMargin = Math.min(100, Math.max(0, desiredMargin || 0));

  const denominator = 1 - clampedMargin / 100 - clampedTaxRate / 100;
  const minimumPrice =
    denominator <= 0 ? Number.POSITIVE_INFINITY : totalCost / denominator;
  const safeSvc = svc > 0 ? svc : 1;
  const rawMaxDiscount = ((svc - minimumPrice) / safeSvc) * 100;
  const maxDiscount = Math.max(0, rawMaxDiscount);
  const grossMargin = ((svc - totalCost) / safeSvc) * 100;
  const netMargin = ((svc - totalCost - taxAmount) / safeSvc) * 100;

  let status: MarginResult["status"] = "safe";
  let message = "";

  if (clampedMargin > 0) {
    // Status relative to desired margin
    if (netMargin >= clampedMargin) {
      status = "safe";
      message = "Margem acima do alvo!";
    } else if (netMargin >= 0) {
      status = "warning";
      message = "Margem abaixo do alvo";
    } else {
      status = "danger";
      message = "Alerta: prejuízo no cenário atual";
    }
  } else {
    // No desired margin set — use absolute thresholds
    if (netMargin >= 20) {
      status = "safe";
      message = "Excelente margem de lucro!";
    } else if (netMargin >= 10) {
      status = "warning";
      message = "Atenção: margem apertada";
    } else {
      status = "danger";
      message = "Alerta: risco de prejuízo";
    }
  }

  return {
    variableCost,
    fixedPerJob,
    totalCost,
    minimumPrice,
    maxDiscount,
    grossMargin,
    taxAmount,
    totalServiceCost,
    netMargin,
    status,
    message,
  };
}

export function parseBR(value: string): number {
  const clean = value.trim().replace(/^R\$\s*/, "");
  if (!clean) return 0;
  if (/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(clean))
    return Number(clean.replace(/\./g, "").replace(",", "."));
  return /^\d+(?:[.,]\d{0,2})?$/.test(clean)
    ? Number(clean.replace(",", "."))
    : NaN;
}

const cents = (n: number) => Math.round((n + Number.EPSILON) * 100);
// Percentages use hundredths of a point. Keep the pricing denominator positive.
export function maxMargin(taxRate: number) {
  return Math.max(0, 9999 - cents(taxRate)) / 100;
}

// Allocate monthly expenses once per job. Round the quote up to preserve the target.
export function quote({
  variableCost,
  fixedCostMonthly,
  jobsPerMonth,
  desiredMargin,
  taxRate,
  das,
  serviceValue,
}: MarginInput & { das: number }) {
  const inputs = [
    variableCost,
    fixedCostMonthly,
    jobsPerMonth,
    desiredMargin,
    taxRate,
    das,
    serviceValue,
  ];
  if (inputs.some((v) => !Number.isFinite(v) || v < 0 || v > 999999999))
    return {
      error:
        "Confira os valores. Use números positivos com até duas casas decimais.",
    } as const;
  if (!Number.isInteger(jobsPerMonth) || jobsPerMonth < 1)
    return {
      error: "Informe pelo menos um serviço por mês, em número inteiro.",
    } as const;
  const rate = cents(taxRate),
    margin = cents(desiredMargin);
  const available = 10000 - rate - margin;
  if (available <= 0)
    return {
      error: "A soma da margem e dos impostos precisa ficar abaixo de 100%.",
    } as const;
  const fixed = Math.round(cents(fixedCostMonthly) / jobsPerMonth);
  const allocated = Math.round(cents(das) / jobsPerMonth);
  const direct = cents(variableCost);
  const base = direct + fixed + allocated;
  if (!base)
    return {
      error: "Informe os custos para calcular o preço sugerido.",
    } as const;
  const suggested = Math.ceil((base * 10000) / available);
  const tax = allocated + Math.round((suggested * rate) / 10000);
  const profit = suggested - direct - fixed - tax;
  const current = cents(serviceValue);
  const currentTax = allocated + Math.round((current * rate) / 10000);
  const currentProfit = current - direct - fixed - currentTax;
  return {
    error: null,
    price: suggested / 100,
    monthlyTax:
      das + Math.round((suggested * jobsPerMonth * rate) / 10000) / 100,
    fixed: fixed / 100,
    direct: direct / 100,
    tax: tax / 100,
    profit: profit / 100,
    currentProfit: currentProfit / 100,
    currentTax: currentTax / 100,
    currentMargin: current ? (currentProfit / current) * 100 : 0,
    discount:
      current > suggested
        ? Math.floor(((current - suggested) * 10000) / current) / 100
        : 0,
  } as const;
}
