import { BlogLinks } from "./Blog";
import { MarginCalculator } from "@/components/calculator/MarginCalculator";
import { useSearchParams } from "react-router-dom";
export default function Index() {
  const [params] = useSearchParams();
  const id = params.get("id");
  return (
    <>
      <div className="hero">
        <div>
          <h1>Quanto cobrar pelo seu serviço?</h1>
          <p>
            Use a calculadora de margem de lucro para definir o preço de venda
            com custos e impostos.
          </p>
        </div>
        <img alt="" src="/growth.svg" width="298" height="148" />
      </div>
      <MarginCalculator key={id} id={id} />
      <BlogLinks />
    </>
  );
}
