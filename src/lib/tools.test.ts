import { describe, expect, it } from "vitest";
import { parseBR } from "./margin-math";
import { tools, calculateTool, type Tool, type Values } from "./tools";

function run(kind: Tool["kind"], changes: Values = {}) {
  const tool = tools.find((t) => t.kind === kind)!;
  const defaults = Object.fromEntries(
    tool.fields.map((f) => [f[0], parseBR(f[2])])
  );
  return calculateTool(tool, { ...defaults, ...changes });
}
describe("specialized calculators", () => {
  it.each([
    ["mei", "R$ 146,52", "R$ 29,31"],
    ["freelancer", "R$ 60,00", "R$ 720,00"],
    ["brigadeiro", "R$ 2,00", "R$ 200,00"],
    ["markup", "1,25×", "R$ 100,00"],
    ["discount", "6,25%", "R$ 24,00"],
  ] as const)("matches the published %s example", (kind, value, last) => {
    const result = run(kind);
    expect(result).toMatchObject({ value });
    if ("rows" in result)
      expect(result.rows[result.rows.length - 1]?.[1]).toBe(last);
  });
  it("allocates fixed costs separately from the MEI bill and card fees", () => {
    const result = run("mei", { das: 100, fixed: 100, sales: 10, fee: 5 });
    expect(result).toMatchObject({
      value: "R$ 160,00",
      rows: [
        ["Custo direto", "R$ 100,00"],
        ["Custos fixos por venda", "R$ 10,00"],
        ["DAS por venda", "R$ 10,00"],
        ["Taxa por venda", "R$ 8,00"],
        ["Lucro por venda", "R$ 32,00"],
      ],
    });
  });
  it("covers monthly income after fees even for fractional billable hours", () => {
    expect(run("freelancer", { fee: 20, hours: 62.5 })).toMatchObject({
      value: "R$ 120,00",
    });
  });
  it("rounds a brigadeiro up before calculating the hundred", () => {
    const result = run("brigadeiro", { yield: 30 });
    expect(result).toMatchObject({ value: "R$ 3,34" });
    if ("rows" in result)
      expect(result.rows[result.rows.length - 1]?.[1]).toBe("R$ 334,00");
  });
  it("allows both commission and tax", () => {
    expect(run("markup", { fee: 5, commission: 5, margin: 40 })).toMatchObject({
      value: "2,00×",
    });
  });
  it("warns when the list price itself is insufficient", () => {
    expect(run("discount", { price: 140 })).toMatchObject({
      value: "0,00%",
      note: expect.stringContaining("R$ 10,00 abaixo"),
    });
  });
  it("preserves the target when a discount leaves a fractional cent", () => {
    expect(
      run("discount", { cost: 100, price: 200, margin: 30 })
    ).toMatchObject({ value: "28,57%" });
  });
  it.each([
    ["mei", { sales: 0 }],
    ["mei", { das: 0 }],
    ["freelancer", { hours: 0 }],
    ["freelancer", { income: NaN }],
    ["brigadeiro", { yield: 0 }],
    ["brigadeiro", { yield: 1.5 }],
    ["markup", { fee: 10, commission: 40, margin: 50 }],
    ["discount", { price: 0 }],
    ["discount", { discount: 101 }],
    ["discount", { cost: -1 }],
  ] as const)("rejects invalid inputs for %s", (kind, values) =>
    expect(run(kind, values)).toHaveProperty("error")
  );
});
