import { BlogLinks } from "./Blog";
import { useState } from "react";
import { Link } from "react-router-dom";
import { RotateCcw, SlidersHorizontal, ArrowLeft } from "lucide-react";
import { Contact, Logo } from "@/components/layout/Header";
import { Field } from "@/components/calculator/Field";
import { ToolLinks } from "@/components/calculator/ToolLinks";
import { parseBR, maxMargin } from "@/lib/margin-math";
import { calculateTool, type Tool } from "@/lib/tools";

function initial(tool: Tool, example: boolean) {
  return Object.fromEntries(
    tool.fields.map(([key, , value]) => [key, example ? value : ""])
  ) as Record<string, string>;
}

export default function ToolPage({ tool }: { tool: Tool }) {
  const [fields, setFields] = useState(() => initial(tool, true));
  const [example, setExample] = useState(true);
  const values = Object.fromEntries(
    tool.fields.map(([key, , , unit]) => [
      key,
      unit === "un." && !/^\d*$/.test(fields[key]) ? NaN : parseBR(fields[key]),
    ])
  );
  const taxes = values.fee + (values.commission ?? 0);
  const limit = Number.isFinite(taxes) && taxes < 100 ? maxMargin(taxes) : null;
  if (limit !== null && values.margin > limit) values.margin = limit;
  const result = calculateTool(tool, values);
  const empty = Object.values(fields).every((v) => !v);
  function reset(show: boolean) {
    setFields(initial(tool, show));
    setExample(show);
  }
  return (
    <>
      <div className="tool-hero">
        <Link className="quiet" to="/#calculadoras">
          <ArrowLeft />
          Todas as calculadoras
        </Link>
        <h1>{tool.title}</h1>
        <p>{tool.description}</p>
      </div>
      <div className="workspace tool-workspace">
        <section className="inputs panel">
          <div className="between">
            <h2>
              <SlidersHorizontal />
              {tool.heading}
            </h2>
            <button className="quiet" onClick={() => reset(false)}>
              <RotateCcw />
              Limpar
            </button>
          </div>
          <div className="costs">
            {tool.fields.map(([key, label, , unit]) => {
              const capped = key === "margin" && limit !== null;
              const value =
                capped && parseBR(fields[key]) > limit
                  ? String(limit).replace(".", ",")
                  : fields[key];
              return (
                <Field
                  key={key}
                  label={label}
                  unit={unit}
                  value={value}
                  integer={unit === "un."}
                  placeholder={unit === "un." ? "0" : "0,00"}
                  onChange={(raw) => {
                    setExample(false);
                    setFields({
                      ...fields,
                      [key]:
                        capped && parseBR(raw) > limit
                          ? String(limit).replace(".", ",")
                          : raw,
                    });
                  }}
                />
              );
            })}
          </div>
          {values.margin === limit && (
            <small role="status">
              Margem máxima de {String(limit).replace(".", ",")}%. Parte do
              preço precisa cobrir os custos da venda.
            </small>
          )}
          <small className="tool-tip">
            {tool.tip}{" "}
            {tool.kind === "mei" && (
              <a
                href="https://www8.receita.fazenda.gov.br/simplesnacional/noticias/NoticiaCompleta.aspx?id=c3b2044c-ff97-432a-b33c-ecf2a3df6dc3"
                target="_blank"
                rel="noreferrer"
              >
                Consultar a Receita Federal
              </a>
            )}
          </small>
          {!example && (
            <button className="quiet" onClick={() => reset(true)}>
              Restaurar exemplo
            </button>
          )}
        </section>
        <section
          className="summary panel"
          aria-live="polite"
          aria-atomic="true"
        >
          {empty || "error" in result ? (
            <>
              <h2>Resultado</h2>
              <p className="per">
                {empty
                  ? "Preencha os dados para ver o resultado."
                  : "error" in result && result.error}
              </p>
            </>
          ) : (
            <>
              <div className="between">
                <h2>{result.label}</h2>
                {example && <span className="example">Exemplo</span>}
              </div>
              <div className="amount">{result.value}</div>
              <div className="breakdown">
                {result.rows.map(([label, value]) => (
                  <div className="between" key={label}>
                    <span>{label}</span>
                    <b>{value}</b>
                  </div>
                ))}
              </div>
              {result.note && <p className="per">{result.note}</p>}
            </>
          )}
        </section>
      </div>
      <div className="workspace tool-reading">
        <article>
          <h2>{tool.question}</h2>
          <p>{tool.formula}</p>
          <p>{tool.example}</p>
          <p>{tool.caution}</p>
          <Link to="/faq">Dúvidas sobre preços e impostos</Link>
        </article>
        <section className="promo panel">
          <Logo />
          <h2>Precisa de uma solução sob medida?</h2>
          <p>{tool.promo}</p>
          <Contact source={tool.kind} label="Conversar com a A1 Lab" />
        </section>
      </div>
      <ToolLinks current={tool.path} />
      <BlogLinks kind={tool.kind} />
    </>
  );
}
