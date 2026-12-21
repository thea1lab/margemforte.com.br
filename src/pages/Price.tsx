import { BlogLinks } from "./Blog";
import { MarginCalculator } from "@/components/calculator/MarginCalculator";
import { useSearchParams } from "react-router-dom";
export default function Price() {
  const [params] = useSearchParams();
  const id = params.get("id");
  return (
    <>
      <div className="hero">
        <div>
          <h1>Calculadora de preço de venda</h1>
          <p>
            Quanto cobrar pelo seu serviço ou produto? Monte o orçamento com os
            custos por venda, as despesas do mês, os impostos e a margem
            desejada.
          </p>
        </div>
        <img alt="" src="/growth.svg" width="298" height="148" />
      </div>
      <MarginCalculator key={id} id={id} />
      <BlogLinks />
    </>
  );
}
