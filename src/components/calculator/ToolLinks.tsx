import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ReceiptText,
  Clock3,
  CakeSlice,
  Percent,
  BadgePercent,
  Calculator,
} from "lucide-react";
import { tools } from "@/lib/tools";

const icons = {
  mei: ReceiptText,
  freelancer: Clock3,
  brigadeiro: CakeSlice,
  markup: Percent,
  discount: BadgePercent,
};
export function ToolLinks({ current }: { current?: string }) {
  return (
    <section id="calculadoras" className="management tool-links">
      <div>
        <h2>{current ? "Outras calculadoras" : "Calculadoras gratuitas"}</h2>
        <p>
          Escolha a conta que você quer fazer. Os valores ficam no seu
          navegador.
        </p>
      </div>
      <div>
        <Link to={current ? "/" : "/#calcular"}>
          <Calculator />
          Margem de lucro
          <ArrowUpRight />
        </Link>
        {current !== "/calculadora/preco-de-venda" && (
          <Link to="/calculadora/preco-de-venda">
            <Calculator />
            Preço de venda detalhado
            <ArrowUpRight />
          </Link>
        )}
        {tools
          .filter((tool) => tool.path !== current)
          .map((tool) => {
            const Icon = icons[tool.kind];
            return (
              <Link key={tool.path} to={tool.path}>
                <Icon />
                {tool.name}
                <ArrowUpRight />
              </Link>
            );
          })}
      </div>
    </section>
  );
}
