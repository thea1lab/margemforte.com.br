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
  if (!clean) return value.trim() ? NaN : 0;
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

// Work in centavos and hundredths of a percentage point. Large intermediate
// products can exceed Number.MAX_SAFE_INTEGER even for valid prices.
function charge(price: number, rate: number) {
  return Number((BigInt(price) * BigInt(rate) + 5000n) / 10000n);
}

function sale(price: number, cost: number, rate: number) {
  const tax = charge(price, rate);
  const profit = price - cost - tax;
  return {
    tax: tax / 100,
    profit: profit / 100,
    margin: price ? (profit * 100) / price : 0,
  };
}

export function saleMargin(
  cost: number,
  price: number,
  rate: number
):
  | ({ error: null } & ReturnType<typeof sale>)
  | { error: string; profit?: never; tax?: never; margin?: never } {
  if (
    ![cost, price, rate].every(
      (n) =>
        Number.isFinite(n) &&
        n >= 0 &&
        n <= 999999999 &&
        Math.abs(n * 100 - cents(n)) < 0.0001
    )
  )
    return {
      error: "Use valores de zero a 999.999.999 com até duas casas decimais.",
    } as const;
  if (!cents(price))
    return { error: "Informe um preço de venda maior que zero." } as const;
  if (rate >= 100)
    return { error: "Informe um percentual abaixo de 100%." } as const;
  return {
    error: null,
    ...sale(cents(price), cents(cost), cents(rate)),
  } as const;
}

// Cover both the monthly total and the rounded allocation shown per sale.
// Rounding a tax UP can erase the fraction of a cent gained by rounding the
// proposed price up, so check the profit again after rounding the tax.
function targetPrice(
  base: number,
  direct: number,
  monthly: number,
  jobs: number,
  rate: number,
  margin: number
) {
  const count = BigInt(jobs);
  const actual = BigInt(direct) * count + BigInt(monthly);
  const shown = BigInt(base) * count;
  const required = (actual > shown ? actual : shown) * 10000n;
  const divisor = BigInt(10000 - rate - margin) * count;
  let price = Number((required + divisor - 1n) / divisor);
  while (
    (BigInt(price) * BigInt(10000 - margin) -
      BigInt(charge(price, rate)) * 10000n) *
      count <
    required
  ) {
    price++;
  }
  return price;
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
  const suggested = targetPrice(
    base,
    direct,
    cents(fixedCostMonthly) + cents(das),
    jobsPerMonth,
    rate,
    margin
  );
  const tax = allocated + charge(suggested, rate);
  const profit = suggested - direct - fixed - tax;
  const current = cents(serviceValue);
  const comparison = sale(current, base, rate);
  return {
    error: null,
    price: suggested / 100,
    monthlyTax:
      das + Math.round((suggested * jobsPerMonth * rate) / 10000) / 100,
    fixed: fixed / 100,
    direct: direct / 100,
    tax: tax / 100,
    profit: profit / 100,
    currentProfit: comparison.profit,
    currentTax: (allocated + cents(comparison.tax)) / 100,
    currentMargin: comparison.margin,
    discount:
      current > suggested
        ? Math.floor(((current - suggested) * 10000) / current) / 100
        : 0,
  } as const;
}
