import { useState, useRef } from "react";
import {
  ArrowDown,
  Bookmark,
  Check,
  ChevronDown,
  CircleHelp,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Trash2,
  X,
  LockKeyhole,
  ArrowRight,
  Calculator,
} from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { toast } from "sonner";
import {
  getCalculation,
  saveCalculation,
  updateCalculation,
  type CostItemType,
  type SavedCalculation,
} from "@/lib/storage";
import { templates, getTemplate } from "@/lib/templates";
import { maxMargin, parseBR, quote } from "@/lib/margin-math";
import { ManagementGuide } from "./ManagementGuide";
import { Contact, Logo } from "../layout/Header";

const decimal = (n: number) =>
  n.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
const money = (n: number) => "R$ " + decimal(n);
const text = (n: number) => String(n).replace(".", ",");
const taxes = {
  simples: "Simples Nacional",
  mei: "MEI",
  custom: "Outra alíquota",
  none: "Sem impostos",
};
const item = (
  label: string,
  value = "",
  type: CostItemType = "currency",
  rate = ""
) => ({ label, value, type, rate, id: crypto.randomUUID() });
type Cost = ReturnType<typeof item>;

function initial(saved?: SavedCalculation, example = false) {
  const regime = saved?.taxRegime;
  const mei = regime === "mei";
  const legacy = mei && saved.dasMonthly === undefined;
  const rows = saved?.costItems.map((c) =>
    item(c.label, text(c.value), c.type, text(c.rate))
  );
  return {
    template: saved?.templateId || "prestador",
    rows: rows?.length
      ? rows
      : [
          item("Materiais e despesas", example ? "180,00" : ""),
          item("Mão de obra", example ? "120,00" : ""),
        ],
    fixed: saved
      ? text(saved.fixedCostMonthly ?? 0)
      : example
        ? "1.000,00"
        : "",
    jobs: saved ? String(saved.jobsPerMonth ?? 1) : example ? "10" : "",
    regime: mei
      ? "mei"
      : regime?.startsWith("simples") || example
        ? "simples"
        : regime && regime !== "none"
          ? "custom"
          : "none",
    rate: saved && !mei ? text(saved.taxRate ?? 0) : example ? "6" : "",
    das: saved?.dasMonthly ? text(saved.dasMonthly) : "",
    margin: saved ? text(saved.desiredMargin) : "30",
    compare: saved ? text(saved.comparePrice ?? saved.serviceValue) : "",
    legacy,
    example,
  };
}

type FieldProps = {
  label: string;
  value: string;
  onChange: (s: string) => void;
  unit?: string;
  placeholder?: string;
  integer?: boolean;
};
function Field({
  label,
  value,
  onChange,
  unit = "R$",
  placeholder = "0,00",
  integer = false,
}: FieldProps) {
  const valid =
    Number.isFinite(parseBR(value)) && (!integer || /^\d*$/.test(value));
  return (
    <label className="field">
      {label}
      <span className={"control " + (!valid ? "invalid" : "")}>
        {unit === "R$" && <span>R$</span>}
        <input
          aria-label={label}
          inputMode={integer ? "numeric" : "decimal"}
          placeholder={placeholder}
          value={value}
          aria-invalid={!valid}
          onFocus={(e) => e.target.select()}
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => {
            if (
              value &&
              valid &&
              unit === "R$" &&
              value !== decimal(parseBR(value))
            )
              onChange(decimal(parseBR(value)));
          }}
        />
        {unit !== "R$" && unit && <span>{unit}</span>}
      </span>
    </label>
  );
}
function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: Record<string, string>;
  onChange: (v: string) => void;
}) {
  return (
    <label className="field">
      {label}
      <span className="dropdown">
        <select
          className="control"
          aria-label={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          {Object.entries(options).map(([v, name]) => (
            <option key={v} value={v}>
              {name}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" />
      </span>
    </label>
  );
}
const messages: Record<string, string> = {
  confeitaria:
    "Quer automatizar o custo das receitas e acompanhar suas encomendas?",
  artesanal: "Quer controlar seus materiais, pedidos e prazos em um só lugar?",
  freelancer: "Quer integrar suas propostas, horas de trabalho e cobranças?",
  consultoria: "Quer reunir contratos, horas e resultados dos seus clientes?",
};
export function MarginCalculator({ id }: { id: string | null }) {
  const navigate = useNavigate();
  const [saved, setSaved] = useState(() => (id ? getCalculation(id) : null));
  const location = useLocation();
  const [form, set] = useState(() =>
    initial(saved, !id && !location.state?.blank)
  );
  const [name, setName] = useState(saved?.name || "");
  const [compareOpen, showCompare] = useState(
    !!saved?.comparePrice || (!!saved && saved.comparePrice === undefined)
  );
  const [editing, edit] = useState(false);
  const modal = useRef<HTMLDialogElement>(null);
  const change = (changes: Partial<typeof form>) =>
    set((prev) => ({ ...prev, example: false, ...changes }));
  const update = (id: string, changes: Partial<Cost>) =>
    change({
      rows: form.rows.map((c) => (c.id === id ? { ...c, ...changes } : c)),
    });
  function reset(example = false) {
    set(initial(undefined, example));
    setSaved(null);
    setName("");
    edit(false);
    showCompare(false);
    if (id) navigate("/", { replace: true, state: { blank: !example } });
  }
  const mei = form.regime === "mei",
    percent = !mei && form.regime !== "none";
  const rate = percent ? parseBR(form.rate) : 0;
  const das = mei ? parseBR(form.das) : 0;
  const jobs =
    !form.jobs && !parseBR(form.fixed) && !das
      ? 1
      : /^\d+$/.test(form.jobs)
        ? Number(form.jobs)
        : 0;
  const rows = form.rows.map((c) => ({
    ...c,
    value: parseBR(c.value),
    rate: c.type === "currency" ? 0 : parseBR(c.rate),
  }));
  const direct = rows.reduce(
    (n, c) =>
      n +
      (c.type === "currency"
        ? c.value
        : Math.round(
            (Math.round(c.value * 100) * Math.round(c.rate * 100)) / 100
          ) / 100),
    0
  );
  const comparison = compareOpen ? parseBR(form.compare) : 0;
  const invalidRate = !Number.isFinite(rate) || rate >= 100;
  const limit = maxMargin(invalidRate ? 0 : rate);
  const requested = parseBR(form.margin);
  const margin = Math.min(requested, limit);
  const atLimit = !invalidRate && margin === limit && !!form.margin;
  const sliderFill = limit ? ((margin || 0) / limit) * 100 : 0;
  const result = quote({
    variableCost: direct,
    fixedCostMonthly: parseBR(form.fixed),
    jobsPerMonth: jobs,
    desiredMargin: margin,
    taxRate: rate,
    das,
    serviceValue: comparison,
  });
  const error = rows.some(
    (c) => !Number.isFinite(c.value) || !Number.isFinite(c.rate)
  )
    ? "Confira os custos. Use números positivos e até duas casas decimais."
    : mei && !das
      ? "Informe o valor mensal do DAS."
      : invalidRate
        ? "Informe uma alíquota de 0% a 99,99%."
        : percent && !form.rate
          ? "Informe a alíquota efetiva sobre a venda."
          : !form.margin
            ? "Informe a margem desejada."
            : rows.some(
                  (c) =>
                    c.type !== "currency" &&
                    Boolean(c.value) !== Boolean(c.rate)
                )
              ? "Informe a quantidade e o preço ou as horas e o valor da hora."
              : result.error;
  const parts = !error
    ? ([
        ["Custos diretos", result.direct, "#accab9"],
        ["Custos fixos por serviço", result.fixed, "#669e88"],
        [
          mei
            ? "DAS por serviço"
            : percent
              ? "Impostos (" + text(rate) + "%)"
              : "Impostos",
          result.tax,
          "#ffe1ad",
        ],
        ["Lucro líquido", result.profit, "#ff922f"],
      ] as const)
    : [];
  function save(copy = false) {
    if (error || !name.trim()) return;
    const price = comparison || result.price;
    const data = {
      name: name.trim(),
      templateId: form.template,
      costItems: rows,
      serviceValue: price,
      comparePrice: comparison,
      desiredMargin: margin,
      taxRate: rate,
      taxRegime: form.regime,
      dasMonthly: das,
      fixedCostMonthly: parseBR(form.fixed),
      jobsPerMonth: jobs,
      fixedCostPerJob: result.fixed,
      taxAmount: comparison ? result.currentTax : result.tax,
      totalCost: result.fixed + result.direct,
      minimumPrice: result.price,
      actualMargin: ((price - result.fixed - result.direct) / price) * 100,
      netMargin: comparison
        ? result.currentMargin
        : (result.profit / result.price) * 100,
      maxDiscount: result.discount,
    };
    try {
      const record =
        saved && !copy
          ? updateCalculation(saved.id, data)
          : saveCalculation(data);
      if (!record) throw new Error();
      setSaved(record);
      modal.current.close();
      toast.success("Simulação salva no histórico.");
    } catch {
      toast.error(
        "Não foi possível salvar. Confira o armazenamento do navegador."
      );
    }
  }
  return (
    <>
      {id && !saved && (
        <p role="alert">
          Simulação não encontrada neste navegador. Você pode fazer uma nova
          simulação.
        </p>
      )}
      <div className="workspace">
        <section className="panel inputs">
          <div className="between">
            <h2>
              <SlidersHorizontal />
              Dados do serviço
            </h2>
            <button className="quiet" onClick={() => reset()}>
              <RotateCcw />
              {form.example ? "Limpar exemplo" : "Limpar"}
            </button>
          </div>
          <div className="costs">
            {form.rows.map((c, i) =>
              editing || i > 1 || c.type !== "currency" ? (
                <div className="extra" key={c.id}>
                  <div className="line">
                    <input
                      aria-label="Nome do custo"
                      className="cost-name"
                      value={c.label}
                      onFocus={(e) => e.target.select()}
                      placeholder="Nome do custo"
                      onChange={(e) => update(c.id, { label: e.target.value })}
                    />
                    <span className="dropdown cost-type">
                      <select
                        aria-label="Tipo de custo"
                        value={c.type}
                        onChange={(e) =>
                          update(c.id, {
                            type: e.target.value as CostItemType,
                            value: "",
                            rate: "",
                          })
                        }
                      >
                        <option value="currency">Total</option>
                        <option value="hours_rate">Por hora</option>
                        <option value="quantity_price">Por unidade</option>
                      </select>
                      <ChevronDown aria-hidden="true" />
                    </span>
                    <button
                      aria-label={"Remover " + c.label}
                      onClick={() =>
                        change({
                          rows: form.rows.filter((row) => row.id !== c.id),
                        })
                      }
                    >
                      <Trash2 />
                    </button>
                  </div>
                  <div className="pair">
                    <Field
                      label={
                        c.type === "currency"
                          ? "Valor"
                          : c.type === "hours_rate"
                            ? "Horas"
                            : "Quantidade"
                      }
                      value={c.value}
                      unit={c.type === "currency" ? "R$" : ""}
                      onChange={(value) => update(c.id, { value })}
                    />
                    {c.type !== "currency" && (
                      <Field
                        label={
                          c.type === "hours_rate"
                            ? "Valor da hora"
                            : "Preço unitário"
                        }
                        value={c.rate}
                        onChange={(rate) => update(c.id, { rate })}
                      />
                    )}
                  </div>
                </div>
              ) : (
                <Field
                  key={c.id}
                  label={c.label || "Custo"}
                  value={c.value}
                  onChange={(value) => update(c.id, { value })}
                />
              )
            )}
          </div>
          <div className="cost-actions">
            <button
              className="quiet"
              onClick={() => {
                change({ rows: [...form.rows, item("Novo custo")] });
                if (form.rows.length < 2) edit(true);
              }}
            >
              <Plus />
              Adicionar custo
            </button>
            <button className="quiet" onClick={() => edit(!editing)}>
              {editing ? <Check /> : null}
              {editing ? "Concluir edição" : "Editar custos"}
            </button>
          </div>
          {editing && (
            <Select
              label="Usar modelo de custos"
              value=""
              options={{
                "": "Escolha um modelo",
                ...Object.fromEntries(templates.map((t) => [t.id, t.name])),
              }}
              onChange={(template) => {
                const tpl = getTemplate(template);
                if (!tpl) return;
                if (
                  confirm(
                    "Substituir os custos do serviço pelos campos deste modelo?"
                  )
                )
                  change({
                    template,
                    rows: tpl.defaultCostItems
                      .map((c) => item(c.label, "", c.type))
                      .concat(
                        tpl.defaultCostItems.length ? [] : [item("Custo")]
                      ),
                  });
              }}
            />
          )}
          <div className="pair separated">
            <Field
              label="Custos fixos mensais"
              value={form.fixed}
              onChange={(fixed) => change({ fixed })}
            />
            <Field
              label="Serviços por mês"
              unit=""
              placeholder="Ex. 10"
              integer
              value={form.jobs}
              onChange={(jobs) => change({ jobs })}
            />
          </div>
          <small>
            Informe o total mensal, como aluguel e internet. A divisão é
            automática.{mei ? " Deixe o DAS fora desses custos." : ""}
          </small>
          <div className="pair separated">
            <Select
              label="Regime tributário"
              value={form.regime}
              options={taxes}
              onChange={(regime) =>
                change({
                  regime,
                  rate: "",
                  das: regime === "mei" && !form.das ? "86,05" : form.das,
                  legacy: false,
                })
              }
            />
            {mei ? (
              <Field
                label="DAS mensal"
                value={form.das}
                onChange={(das) => change({ das, legacy: false })}
              />
            ) : percent ? (
              <Field
                label="Alíquota efetiva"
                value={form.rate}
                unit="%"
                placeholder="Ex. 6"
                onChange={(rate) => change({ rate })}
              />
            ) : null}
          </div>
          <small>
            {mei
              ? form.legacy
                ? "Simulação antiga. Substitua os 5% pelo valor da sua guia mensal."
                : "MEI de serviços em 2026 paga R$ 86,05 por mês. Confira sua guia e ajuste se necessário."
              : percent
                ? form.regime === "simples"
                  ? "Confira a taxa efetiva no PGDAS-D." +
                    (rate === 6 ? " Os 6% são um exemplo." : "")
                  : "Informe o percentual de imposto sobre a venda."
                : "A estimativa não inclui impostos."}{" "}
            <Link to="/faq#impostos" target="_blank" rel="noopener">
              Entenda os impostos
            </Link>
          </small>
          {!error && form.jobs && form.regime !== "none" && (
            <p className="monthly">
              {mei ? "DAS mensal" : "Impostos estimados no mês"}{" "}
              <strong>{money(result.monthlyTax)}</strong>
              {!mei && " se todos os serviços tiverem o preço sugerido."}
            </p>
          )}
          <div className="separated margin">
            <div className="between">
              <label htmlFor="margin">Margem de lucro desejada</label>
              <span className="control">
                <input
                  aria-label="Margem em porcentagem"
                  inputMode="decimal"
                  aria-describedby="margin-hint"
                  value={requested > limit ? text(limit) : form.margin}
                  onFocus={(e) => e.target.select()}
                  onChange={(e) => {
                    const value = e.target.value;
                    change({
                      margin: parseBR(value) > limit ? text(limit) : value,
                    });
                  }}
                />
                %
              </span>
            </div>
            <input
              type="range"
              id="margin"
              min="0"
              max={limit}
              step="0.01"
              aria-describedby="margin-hint"
              aria-valuetext={text(margin || 0) + "%"}
              value={margin || 0}
              onChange={(e) => change({ margin: text(e.target.valueAsNumber) })}
              style={{
                background: `linear-gradient(to right,#235d46 ${sliderFill}%,#dce5dc 0)`,
              }}
            />
            <div className="between">
              <small>0%</small>
              <small>Máx. {text(limit)}%</small>
            </div>
            <small id="margin-hint" role="status">
              {atLimit &&
                (rate > 0
                  ? `Se você cobrar R$ 100,00, vai pagar ${money(rate)} de impostos. Para lucrar os ${money(100 - rate)} restantes (${text((10000 - Math.round(rate * 100)) / 100)}%), o custo do serviço teria que ser zero.`
                  : "Uma margem de 100% significa lucrar R$ 100,00 a cada R$ 100,00 cobrados. Qualquer gasto com materiais, mão de obra ou outras despesas reduz esse lucro.")}
            </small>
          </div>
          <button
            className="quiet compare"
            aria-expanded={compareOpen}
            onClick={() => showCompare(!compareOpen)}
          >
            <Calculator />
            Comparar com meu preço atual
            <ChevronDown />
          </button>
          {compareOpen && (
            <div className="compare-box">
              <Field
                label="Quanto você cobra hoje?"
                value={form.compare}
                onChange={(compare) => change({ compare })}
              />
              {!error && comparison > 0 && (
                <p>
                  Com esse preço, você{" "}
                  {result.currentProfit < 0 ? "perde" : "ganha"}{" "}
                  {money(Math.abs(result.currentProfit))} por serviço e paga{" "}
                  {money(result.currentTax)} em tributos por serviço. Margem de{" "}
                  {decimal(result.currentMargin)}%.{" "}
                  {result.discount > 0
                    ? "Desconto máximo para manter a meta de lucro de " +
                      text(margin) +
                      "% é de " +
                      text(result.discount) +
                      "%."
                    : comparison < result.price
                      ? "Faltam " +
                        money(result.price - comparison) +
                        " para atingir a meta."
                      : ""}
                </p>
              )}
            </div>
          )}
          <a className="btn green mobile-result" href="#resultado">
            Ver resultado
            <ArrowDown />
          </a>
        </section>
        <aside>
          <section className="summary panel" id="resultado">
            <div aria-live="polite">
              <div className="between">
                <h2>Preço sugerido</h2>
                {form.example ? (
                  <span className="example">Exemplo</span>
                ) : (
                  <button
                    className="help"
                    aria-label="Ver como o preço é calculado"
                    onClick={() => {
                      const details =
                        document.querySelector<HTMLDetailsElement>("#formula");
                      if (details) {
                        details.open = true;
                        details.scrollIntoView();
                      }
                    }}
                  >
                    <CircleHelp />
                  </button>
                )}
              </div>
              {error ? (
                <div className="empty">
                  <p>{error}</p>
                  <button
                    className="quiet"
                    onClick={() => {
                      if (
                        (!form.rows.some((c) => c.value || c.rate) &&
                          !form.fixed) ||
                        confirm("Substituir os valores atuais pelo exemplo?")
                      )
                        reset(true);
                    }}
                  >
                    Carregar exemplo
                    <ArrowRight />
                  </button>
                </div>
              ) : (
                <>
                  <div className="amount">
                    <span>R$</span> {decimal(result.price)}
                  </div>
                  <p className="per">por serviço</p>
                  <div className="bar">
                    {parts.map(
                      ([label, val, color]) =>
                        val > 0 && (
                          <i
                            key={label}
                            style={{ background: color, flex: val }}
                          />
                        )
                    )}
                  </div>
                  <div className="breakdown">
                    {parts.map(([label, val, color]) => (
                      <div className="between" key={label}>
                        <span>
                          <i style={{ background: color }} />
                          {label}
                        </span>
                        <b>{money(val)}</b>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
            <button
              className="btn save"
              disabled={!!error}
              onClick={() => modal.current.showModal()}
            >
              <Bookmark />
              Salvar simulação
            </button>
          </section>
          <section className="promo panel">
            <Logo />
            <h2>Precisa de uma solução sob medida?</h2>
            <p>
              {messages[form.template] ||
                "A A1 Lab desenvolve sistemas para automatizar orçamentos, organizar custos e acompanhar seus resultados."}
            </p>
            <Contact source={form.template} label="Conversar com a A1 Lab" />
          </section>
        </aside>
      </div>
      <div className="below">
        <details id="formula">
          <summary>Como calculamos o preço sugerido?</summary>
          <p>
            Somamos os custos do serviço e a parte dos custos mensais que cabe a
            ele, incluindo o DAS se você for MEI. Dividimos o total pela parcela
            do preço que sobra após reservar o lucro e os impostos percentuais.
            Arredondamos o preço para cima até o centavo.
          </p>
          {!error && (
            <p>
              {money(result.direct + result.fixed + (mei ? result.tax : 0))} ÷
              (100% − {text(margin)}% de lucro − {text(rate)}% de impostos) ={" "}
              {money(result.price)}.
            </p>
          )}
          <p>
            <Link to="/faq" target="_blank" rel="noopener">
              Veja um exemplo de preço de serviço passo a passo
            </Link>
            . Esta é uma estimativa para definir seu preço. Confirme os tributos
            aplicáveis com seu contador.
          </p>
        </details>
        <span>
          <LockKeyhole />
          Suas simulações ficam neste navegador.
        </span>
      </div>
      <ManagementGuide
        example={
          !error && result.direct > 0
            ? {
                price: money(result.price),
                profit: money(result.profit),
                direct: money(result.direct),
              }
            : undefined
        }
      />
      <dialog ref={modal} aria-labelledby="save-title">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            save();
          }}
        >
          <div className="between">
            <h2 id="save-title">Salvar simulação</h2>
            <button
              type="button"
              aria-label="Fechar"
              onClick={() => modal.current.close()}
            >
              <X />
            </button>
          </div>
          <label className="field">
            Nome da simulação
            <input
              autoFocus
              required
              className="control"
              value={name}
              placeholder="Ex. Instalação elétrica"
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <small>Salva somente neste navegador.</small>
          <button className="btn green" disabled={!name.trim()}>
            {saved ? "Atualizar simulação" : "Salvar no histórico"}
          </button>
          {saved && (
            <button type="button" className="quiet" onClick={() => save(true)}>
              Salvar como nova
            </button>
          )}
        </form>
      </dialog>
    </>
  );
}
