import { useState } from "react";
import { parseBR, saleMargin } from "@/lib/margin-math";
import { decimal } from "@/lib/tools";
import { Field } from "./Field";

export function MonthlyMargin() {
  const [revenue, setRevenue] = useState("1.000,00");
  const [cost, setCost] = useState("860,00");
  const sales = parseBR(revenue);
  const result = saleMargin(parseBR(cost), sales, 0);
  const error =
    !revenue.trim() || !cost.trim()
      ? "Preencha os dois totais do mês."
      : sales === 0
        ? "Com faturamento zero, não é possível calcular a margem."
        : result.error;
  return (
    <section
      className="panel monthly-margin"
      aria-label="Simulador de margem mensal"
    >
      <h2>Calcule a margem de lucro do mês</h2>
      <p>
        Troque os valores da gráfica pelos seus. Inclua os impostos no total de
        gastos.
      </p>
      <div className="costs">
        <Field
          label="Faturamento do mês"
          value={revenue}
          onChange={setRevenue}
        />
        <Field label="Gastos do mês" value={cost} onChange={setCost} />
      </div>
      <output aria-live="polite">
        {error || (
          <>
            <strong>{decimal(result.margin)}% de margem</strong>
            <span>
              {result.profit < 0 ? "Prejuízo" : "Lucro"} de R\u00a0
              {decimal(Math.abs(result.profit))}
            </span>
          </>
        )}
      </output>
    </section>
  );
}
