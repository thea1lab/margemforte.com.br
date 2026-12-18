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
            Calcule o preço de venda com seus custos, impostos e a margem de
            lucro que você quer.
          </p>
        </div>
        <img alt="" src="/growth.svg" width="298" height="148" />
      </div>
      <MarginCalculator key={id} id={id} />
    </>
  );
}
