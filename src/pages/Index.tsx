import { useState } from "react";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { ArrowRight, Percent, RotateCcw, Tag } from "lucide-react";
import { BlogLinks } from "./Blog";
import { Contact, Logo } from "@/components/layout/Header";
import { Field } from "@/components/calculator/Field";
import { ManagementGuide } from "@/components/calculator/ManagementGuide";
import { ToolLinks } from "@/components/calculator/ToolLinks";
import { decimal } from "@/lib/tools";
import { maxMargin, parseBR, quote, saleMargin } from "@/lib/margin-math";

const example = { cost: "80,00", price: "100,00", target: "20", tax: "" };
const empty = { cost: "", price: "", target: "", tax: "" };
const money = (value: number) => "R$ " + decimal(value);
const percent = (value: number) => decimal(value).replace(/,00$/, "") + "%";

function QuickCalculator() {
  const [pricing, setPricing] = useState(false);
  const [data, setData] = useState(example);
  const update = (key: keyof typeof data) => (value: string) =>
    setData((prev) => ({ ...prev, [key]: value }));
  const cost = parseBR(data.cost);
  const tax = parseBR(data.tax);
  const limit = Number.isFinite(tax) && tax < 100 ? maxMargin(tax) : null;
  const target = Math.min(parseBR(data.target), limit ?? 99.99);
  const desired = pricing ? target : 0;
  const offer = quote({
    variableCost: cost,
    serviceValue: 0,
    jobsPerMonth: 1,
    das: 0,
    taxRate: tax,
    fixedCostMonthly: 0,
    desiredMargin: desired,
  });
  const price = pricing ? offer.price : parseBR(data.price);
  const result =
    pricing && !offer.error
      ? {
          error: null,
          profit: offer.profit,
          tax: offer.tax,
          margin: (offer.profit / offer.price) * 100,
        }
      : saleMargin(cost, price, tax);
  const error = !data.cost.trim()
    ? "Informe o custo total da venda."
    : !Number.isFinite(cost)
      ? "Confira o custo. Use até duas casas decimais."
      : limit === null
        ? "Informe os impostos de 0% a 99,99%."
        : pricing && (!data.target.trim() || !Number.isFinite(target))
          ? "Informe a margem desejada."
          : pricing && cost === 0
            ? "Informe um custo maior que zero para calcular o preço."
            : pricing && offer.error
              ? offer.error
              : result.error;
  const loss = result.profit < 0;
  const parts = [
    ["Custo total", cost, "#accab9"],
    ["Impostos", result.tax, "#ffe1ad"],
    [
      loss ? "Prejuízo" : "Lucro",
      Math.abs(result.profit),
      loss ? "#ffb59c" : "#ff922f",
    ],
  ] as const;
  const activeExample = data === example;
  const draft =
    !error && cost > 0
      ? {
          cost: data.cost,
          rate: data.tax,
          margin: String(
            pricing
              ? target
              : Math.max(0, Math.floor(result.margin * 100 + 1e-8) / 100)
          ).replace(".", ","),
          compare: pricing ? "" : data.price,
        }
      : undefined;
  return (
    <div className="workspace quick" id="calcular">
      <form
        className="panel inputs"
        onSubmit={(event) => {
          event.preventDefault();
          document.getElementById("resultado")?.focus();
        }}
      >
        <div className="between">
          <h2>Dados da venda</h2>
          <button
            type="button"
            className="quiet"
            onClick={() => setData(empty)}
          >
            <RotateCcw />
            {activeExample ? "Limpar exemplo" : "Limpar"}
          </button>
        </div>
        <div
          className="mode"
          role="group"
          aria-label="O que você quer calcular?"
        >
          <button
            type="button"
            aria-pressed={!pricing}
            onClick={() => setPricing(false)}
          >
            <Percent />
            Calcular margem
          </button>
          <button
            type="button"
            aria-pressed={pricing}
            onClick={() => setPricing(true)}
          >
            <Tag />
            Calcular preço
          </button>
        </div>
        <div className="costs">
          <Field
            label="Custo total"
            value={data.cost}
            onChange={update("cost")}
          />
          {pricing ? (
            <Field
              key="target"
              label="Margem desejada"
              unit="%"
              value={
                limit !== null && parseBR(data.target) > limit
                  ? String(limit).replace(".", ",")
                  : data.target
              }
              onChange={(raw) =>
                update("target")(
                  limit !== null && parseBR(raw) > limit
                    ? String(limit).replace(".", ",")
                    : raw
                )
              }
            />
          ) : (
            <Field
              key="price"
              label="Preço de venda"
              value={data.price}
              onChange={update("price")}
            />
          )}
        </div>
        <small>
          Inclua materiais, mão de obra e a parte das despesas fixas desta
          venda.
        </small>
        <div className="quick-tax">
          <Field
            label="Impostos sobre a venda"
            unit="%"
            value={data.tax}
            onChange={update("tax")}
            placeholder="0"
          />
          <small>
            Opcional. Deixe em branco se o imposto já entrou no custo.
          </small>
        </div>
        {pricing && limit !== null && target === limit && data.target && (
          <small role="status">
            Margem máxima de {percent(limit)}. Uma parte do preço precisa cobrir
            o custo da venda.
          </small>
        )}
        <Link
          className="quiet advanced"
          to="/calculadora/preco-de-venda"
          state={{ draft, blank: !draft }}
        >
          Detalhar custos e salvar orçamento <ArrowRight />
        </Link>
        <button hidden type="submit">
          Ver resultado
        </button>
      </form>
      <section
        id="resultado"
        tabIndex={-1}
        className="summary panel"
        aria-live="polite"
        aria-atomic="true"
      >
        <div className="between">
          <h2>{pricing ? "Preço de venda sugerido" : "Margem de lucro"}</h2>
          {activeExample && <span className="example">Exemplo</span>}
        </div>
        {error ? (
          <div className="empty">
            <p>{error}</p>
            <button className="quiet" onClick={() => setData(example)}>
              Carregar exemplo <ArrowRight />
            </button>
          </div>
        ) : (
          <>
            <div className="amount">
              {pricing ? money(price) : percent(result.margin)}
            </div>
            <p className="per">
              {pricing
                ? "Margem estimada de " + percent(result.margin)
                : loss
                  ? "Você perde " + money(-result.profit) + " por venda."
                  : result.profit === 0
                    ? "A venda cobre os gastos, sem lucro."
                    : "Sobram " +
                      money(result.profit) +
                      " de cada venda de " +
                      money(price) +
                      "."}
            </p>
            {loss ? (
              <p className="shortfall">
                Para cobrir os gastos, o preço mínimo é de {money(offer.price)}.
              </p>
            ) : (
              <div className="bar" aria-hidden="true">
                {parts.map(
                  ([name, n, color]) =>
                    n > 0 && (
                      <i key={name} style={{ background: color, flex: n }} />
                    )
                )}
              </div>
            )}
            <div className="breakdown">
              {parts.map(([name, n, color]) => (
                <div key={name} className="between">
                  <span>
                    <i style={{ background: color }} />
                    {name}
                  </span>
                  <b>{money(n)}</b>
                </div>
              ))}
            </div>
            <p className="quick-formula">
              {pricing
                ? money(cost) +
                  " ÷ (100% − " +
                  percent(target) +
                  " − " +
                  percent(tax) +
                  "). Ajustamos os centavos para preservar a margem."
                : money(result.profit) +
                  " ÷ " +
                  money(price) +
                  (Number.isInteger(result.margin * 100)
                    ? " × 100 = "
                    : " × 100 ≈ ") +
                  percent(result.margin)}
            </p>
          </>
        )}
      </section>
    </div>
  );
}

export default function Index() {
  const [params] = useSearchParams();
  if (params.get("id"))
    return (
      <Navigate
        replace
        to={"/calculadora/preco-de-venda?" + params.toString()}
      />
    );
  return (
    <>
      <div className="hero">
        <div>
          <h1>Calculadora de margem de lucro</h1>
          <p>
            Informe custo e preço para ver quanto sobra. Para descobrir quanto
            cobrar, escolha "Calcular preço".
          </p>
        </div>
        <img alt="" src="/growth.svg" width="298" height="148" />
      </div>
      <QuickCalculator />
      <div className="workspace tool-reading" id="formula">
        <article>
          <h2>Como calcular a margem de lucro?</h2>
          <p>
            Subtraia os custos e os impostos do preço de venda. Divida o lucro
            pelo preço de venda e multiplique por 100.
          </p>
          <p>
            Se você vende por R$ 100 e gasta R$ 80, sobram R$ 20. A margem é de
            20% sobre a venda. Já o acréscimo sobre o custo é de 25% (R$ 20 ÷ R$
            80). Essa é a diferença entre margem e{" "}
            <Link to="/calculadora/markup">markup</Link>.
          </p>
          <h2>Quanto cobrar para ter 20% de margem?</h2>
          <p>
            Se ainda houver 6% de impostos, o lucro cai para R$ 14 e a margem
            para 14%. Para manter 20% de margem, restam 74% do preço para pagar
            os custos. Divida R$ 80 por 0,74.
          </p>
          <p>
            Com R$ 108,11, o imposto arredondado fica em R$ 6,49 e sobram R$
            21,62, pouco menos de 20%. Por isso a calculadora sugere R$ 108,12.
          </p>
          <p>
            O resultado estima o lucro líquido se você incluir todos os gastos.
            Para distribuir aluguel e despesas mensais entre as vendas, use a{" "}
            <Link to="/calculadora/preco-de-venda">
              calculadora de preço de venda
            </Link>
            .
          </p>
        </article>
        <section className="promo panel">
          <Logo />
          <h2>Precisa calcular a margem de cada pedido?</h2>
          <p>
            A A1 Lab cria sistemas sob medida para reunir custos, vendas e
            impostos e acompanhar o lucro por produto ou serviço.
          </p>
          <Contact source="margem" />
        </section>
      </div>
      <ToolLinks />
      <ManagementGuide />
      <BlogLinks />
    </>
  );
}
