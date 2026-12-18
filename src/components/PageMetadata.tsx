import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

const base = "https://margemforte.com.br";
const pages = {
  "/": {
    title: "Margem Forte | Calculadora de preço de serviço e lucro",
    description:
      "Descubra quanto cobrar pelo seu serviço. Calcule custos, impostos, lucro e desconto máximo com a calculadora gratuita da A1 Lab.",
  },
  "/faq": {
    title: "Dúvidas sobre preços e impostos | Margem Forte",
    description:
      "Entenda o DAS do MEI, a alíquota do Simples Nacional, o valor da hora e a diferença entre margem e acréscimo.",
  },
};
const publisher = {
  "@type": "Organization",
  name: "A1 Lab",
  url: "https://a1lab.com.br/",
  logo: base + "/brand/logo-21-09.svg",
};
export function PageMetadata() {
  const { pathname } = useLocation();
  const page = pages[pathname as keyof typeof pages];
  if (!page)
    return (
      <Helmet>
        <title>
          {pathname === "/historico" ? "Histórico" : "Página não encontrada"} |
          Margem Forte
        </title>
        <meta name="robots" content="noindex" />
      </Helmet>
    );
  const url = base + pathname;
  const data = {
    "@context": "https://schema.org",
    url,
    description: page.description,
    inLanguage: "pt-BR",
    publisher,
    ...(pathname === "/"
      ? {
          "@type": "WebApplication",
          name: "Margem Forte",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
          featureList: [
            "Preço sugerido por serviço",
            "Rateio do DAS mensal do MEI",
            "Estimativa de impostos e lucro",
            "Desconto máximo",
            "Histórico local e exportação CSV e JSON",
          ],
        }
      : {
          "@type": "WebPage",
          name: page.title,
          isPartOf: {
            "@type": "WebSite",
            name: "Margem Forte",
            url: base + "/",
          },
        }),
  };
  return (
    <Helmet>
      <title>{page.title}</title>
      <link rel="canonical" href={url} />
      <meta name="description" content={page.description} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={url} />
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
  );
}
