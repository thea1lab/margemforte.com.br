const STORAGE_KEY = "margemforte_calculations";

export type CostItemType = "currency" | "hours_rate" | "quantity_price";

export interface SavedCostItem {
  id: string;
  label: string;
  type: CostItemType;
  /** For currency: the value in BRL. For hours_rate: hours. For quantity_price: quantity. */
  value: number;
  /** For hours_rate: rate per hour. For quantity_price: unit price. Unused for currency. */
  rate: number;
}

export interface SavedCalculation {
  id: string;
  name: string;
  templateId: string;
  costItems: SavedCostItem[];
  serviceValue: number;
  desiredMargin: number;
  // Computed results stored for display in history
  totalCost: number;
  minimumPrice: number;
  actualMargin: number;
  maxDiscount: number;
  createdAt: string;
  updatedAt: string;
  // New optional fields (backward-compatible)
  taxRate?: number;
  dasMonthly?: number;
  comparePrice?: number;
  taxRegime?: string;
  fixedCostMonthly?: number;
  jobsPerMonth?: number;
  fixedCostPerJob?: number;
  taxAmount?: number;
  netMargin?: number;
}

function readAll(): SavedCalculation[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeAll(calculations: SavedCalculation[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(calculations));
  } catch (e) {
    console.error("localStorage write failed (possibly full):", e);
    throw new Error(
      "Não foi possível salvar. O armazenamento local pode estar cheio."
    );
  }
}

export function saveCalculation(
  data: Omit<SavedCalculation, "id" | "createdAt" | "updatedAt">
): SavedCalculation {
  const all = readAll();
  const now = new Date().toISOString();
  const calc: SavedCalculation = {
    ...data,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
  };
  all.unshift(calc);
  writeAll(all);
  return calc;
}

export function updateCalculation(
  id: string,
  data: Partial<Omit<SavedCalculation, "id" | "createdAt">>
): SavedCalculation | null {
  const all = readAll();
  const idx = all.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  all[idx] = { ...all[idx], ...data, updatedAt: new Date().toISOString() };
  writeAll(all);
  return all[idx];
}

export function getCalculation(id: string): SavedCalculation | null {
  return readAll().find((c) => c.id === id) ?? null;
}

export function listCalculations(params?: {
  search?: string;
  page?: number;
  pageSize?: number;
}): { data: SavedCalculation[]; total: number } {
  let all = readAll();
  if (params?.search) {
    const q = params.search.toLowerCase();
    all = all.filter((c) => c.name.toLowerCase().includes(q));
  }
  const total = all.length;
  if (params?.page && params?.pageSize) {
    const start = (params.page - 1) * params.pageSize;
    all = all.slice(start, start + params.pageSize);
  }
  return { data: all, total };
}

export function deleteCalculation(id: string): boolean {
  const all = readAll();
  const filtered = all.filter((c) => c.id !== id);
  if (filtered.length === all.length) return false;
  writeAll(filtered);
  return true;
}

export function importCalculations(json: string): number {
  const incoming: SavedCalculation[] = JSON.parse(json);
  if (!Array.isArray(incoming))
    throw new Error("Formato inválido: esperava uma lista de simulações.");
  if (
    incoming.some(
      (c) =>
        !c ||
        typeof c.id !== "string" ||
        typeof c.name !== "string" ||
        typeof c.templateId !== "string" ||
        (typeof c.taxRegime !== "undefined" &&
          typeof c.taxRegime !== "string") ||
        ![c.serviceValue, c.totalCost, c.desiredMargin, c.actualMargin].every(
          Number.isFinite
        ) ||
        ![
          c.taxRate,
          c.fixedCostMonthly,
          c.taxAmount,
          c.netMargin,
          c.fixedCostPerJob,
          c.dasMonthly,
          c.comparePrice,
          c.jobsPerMonth,
        ].every((n) => n == null || Number.isFinite(n)) ||
        !Array.isArray(c.costItems) ||
        c.costItems.some(
          (item) =>
            !item ||
            typeof item.label !== "string" ||
            !["currency", "quantity_price", "hours_rate"].includes(item.type) ||
            !Number.isFinite(item.value) ||
            (item.type !== "currency" && !Number.isFinite(item.rate))
        )
    )
  )
    throw new Error("Dados de simulação inválidos.");
  const existing = readAll();
  const existingIds = new Set(existing.map((c) => c.id));
  const newItems = incoming.filter((c) => c.id && !existingIds.has(c.id));
  if (newItems.length > 0) {
    writeAll([...newItems, ...existing]);
  }
  return newItems.length;
}

export function exportCalculationsJSON(): string {
  return JSON.stringify(readAll(), null, 2);
}

export function exportCalculationsCSV(): string {
  const all = readAll();
  if (all.length === 0) return "";
  const header =
    "Nome,Template,Valor do Serviço,Custo Total,Margem Desejada,Margem Bruta,Margem Líquida,Impostos (%),Impostos (R$),Custo Fixo/Serviço,Preço Sugerido,Desconto Máximo,Criado em,DAS Mensal,Serviços por mês";
  const rows = all.map((c) =>
    [
      `"${c.name.replace(/"/g, '""')}"`,
      `"${c.templateId}"`,
      c.serviceValue.toFixed(2),
      (c.totalCost + (c.taxAmount ?? 0)).toFixed(2),
      c.desiredMargin.toFixed(2),
      c.actualMargin.toFixed(2),
      (c.netMargin ?? c.actualMargin).toFixed(2),
      (c.taxRate ?? 0).toFixed(2),
      (c.taxAmount ?? 0).toFixed(2),
      (c.fixedCostPerJob ?? 0).toFixed(2),
      Number.isFinite(c.minimumPrice)
        ? c.minimumPrice.toFixed(2)
        : "indefinido",
      Number.isFinite(c.maxDiscount) ? c.maxDiscount.toFixed(2) : "indefinido",
      c.createdAt,
      (c.dasMonthly ?? 0).toFixed(2),
      c.jobsPerMonth ?? "",
    ].join(",")
  );
  return [header, ...rows].join("\n");
}

export function exportCalculationText(id: string): string | null {
  const c = getCalculation(id);
  if (!c) return null;
  const formatBRL = (v: number) =>
    new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(v);
  const lines = [
    `Simulação: ${c.name}`,
    `Modelo: ${c.templateId}`,
    ...(c.taxRegime === "mei" && c.dasMonthly === undefined
      ? ["Simulação antiga. Revise o DAS antes de usar estes valores."]
      : []),
    ``,
    `Itens de custo:`,
    ...c.costItems.map((item) => {
      if (item.type === "currency")
        return `  - ${item.label}: ${formatBRL(item.value)}`;
      if (item.type === "hours_rate")
        return `  - ${item.label}: ${item.value}h x ${formatBRL(item.rate)} = ${formatBRL(item.value * item.rate)}`;
      return `  - ${item.label}: ${item.value} x ${formatBRL(item.rate)} = ${formatBRL(item.value * item.rate)}`;
    }),
    ``,
    `Custo total do serviço: ${formatBRL(c.totalCost + (c.taxAmount ?? 0))}${c.taxAmount ? ` (produção ${formatBRL(c.totalCost)} + impostos ${formatBRL(c.taxAmount)})` : ""}`,
    ...(c.fixedCostPerJob
      ? [`Custo fixo por serviço: ${formatBRL(c.fixedCostPerJob)}`]
      : []),
    `Valor do serviço: ${formatBRL(c.serviceValue)}`,
    `Margem desejada: ${c.desiredMargin.toFixed(2)}%`,
    `Margem bruta: ${c.actualMargin.toFixed(2)}%`,
    ...(c.dasMonthly
      ? [
          `DAS mensal: ${formatBRL(c.dasMonthly)} (por serviço: ${formatBRL(c.taxAmount)})`,
        ]
      : []),
    ...(c.taxRate
      ? [`Impostos: ${c.taxRate.toFixed(2)}% (${formatBRL(c.taxAmount ?? 0)})`]
      : []),
    `Margem líquida: ${(c.netMargin ?? c.actualMargin).toFixed(2)}%`,
    `Preço sugerido: ${Number.isFinite(c.minimumPrice) ? formatBRL(c.minimumPrice) : "indefinido"}`,
    `Desconto máximo: ${Number.isFinite(c.maxDiscount) ? c.maxDiscount.toFixed(2) + "%" : "indefinido"}`,
    ``,
    `Criado em: ${new Date(c.createdAt).toLocaleString("pt-BR")}`,
  ];
  return lines.join("\n");
}
