import { useRef, useState } from "react";
import { Link } from "react-router-dom";

import { Copy, Trash2, Plus, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import {
  deleteCalculation,
  exportCalculationText,
  exportCalculationsCSV,
  exportCalculationsJSON,
  importCalculations,
  listCalculations,
} from "@/lib/storage";
function download(ext: string, data: string) {
  const url = URL.createObjectURL(
    new Blob([data], {
      type: ext === "csv" ? "text/csv;charset=utf-8" : "application/json",
    })
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = "margem-forte." + ext;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export default function Historico() {
  const [search, setSearch] = useState("");
  const [records, refresh] = useState(() => listCalculations().data);
  const file = useRef<HTMLInputElement>(null);
  const visible = records.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <section className="page">
      <h1>Histórico de simulações</h1>
      <p>
        Suas simulações ficam salvas neste navegador. Para levar os dados a
        outro aparelho, exporte e importe o arquivo JSON.
      </p>
      <div className="line tools">
        <Link
          className="btn green"
          to="/calculadora/preco-de-venda"
          state={{ blank: true }}
        >
          <Plus />
          Nova simulação
        </Link>
        <input
          hidden
          type="file"
          ref={file}
          accept=".json"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            if (!f) return;
            try {
              const n = importCalculations(await f.text());
              refresh(listCalculations().data);
              toast.success("Simulações importadas: " + n);
            } catch {
              toast.error(
                "Não foi possível importar. Confira o arquivo JSON e o espaço disponível."
              );
            }
          }}
        />
        <button className="quiet" onClick={() => file.current.click()}>
          Importar JSON
        </button>
        {!!records.length && (
          <>
            <button
              className="quiet"
              onClick={() => download("json", exportCalculationsJSON())}
            >
              Exportar JSON
            </button>
            <button
              className="quiet"
              onClick={() => download("csv", exportCalculationsCSV())}
            >
              Exportar CSV
            </button>
          </>
        )}
      </div>
      {!!records.length && (
        <input
          type="search"
          className="control"
          placeholder="Buscar simulação"
          aria-label="Buscar simulação"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      )}
      {!visible.length && (
        <p>
          {records.length
            ? "Nenhuma simulação encontrada."
            : "Você ainda não salvou nenhuma simulação."}
        </p>
      )}
      {visible.map((r) => (
        <article className="record" key={r.id}>
          <div>
            <small>{new Date(r.updatedAt).toLocaleDateString("pt-BR")}</small>
            <h2>{r.name}</h2>
            {r.taxRegime === "mei" && r.dasMonthly === undefined ? (
              <small>MEI antigo. Reabra para revisar o DAS mensal.</small>
            ) : (
              <p>
                Preço sugerido{" "}
                {r.minimumPrice?.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                }) ?? "indisponível"}
              </p>
            )}
          </div>
          <div className="line">
            <button
              className="quiet"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(
                    exportCalculationText(r.id)
                  );
                  toast.success("Resumo copiado com os custos e a margem.");
                } catch {
                  toast.error("Não foi possível copiar.");
                }
              }}
            >
              <Copy />
              Copiar
            </button>
            <button
              aria-label={"Excluir " + r.name}
              onClick={() => {
                if (confirm("Excluir a simulação " + r.name + "?")) {
                  try {
                    deleteCalculation(r.id);
                    refresh(listCalculations().data);
                  } catch {
                    toast.error("Não foi possível excluir.");
                  }
                }
              }}
            >
              <Trash2 />
            </button>
            <Link
              className="btn green"
              to={"/calculadora/preco-de-venda?id=" + encodeURIComponent(r.id)}
            >
              Abrir
              <ArrowRight />
            </Link>
          </div>
        </article>
      ))}
    </section>
  );
}
