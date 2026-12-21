import { posts } from "@/lib/blog";
import { tools } from "@/lib/tools";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

const base = "https://margemforte.com.br";
const pages = {
  "/blog": {
    title: "Gestão na prática | Blog da Margem Forte",
    description:
      "Guias de finanças para MEIs, freelancers e pequenos negócios. Aprenda a organizar o caixa, definir preços e calcular o lucro com exemplos em reais.",
  },
  "/": {
    title: "Calculadora de margem de lucro e preço de venda | Margem Forte",
    description:
      "Informe custo e preço de venda para calcular a margem de lucro em porcentagem e o lucro em reais. Veja também quanto cobrar para atingir sua meta.",
  },
  "/calculadora/preco-de-venda": {
    title:
      "Calculadora de preço de venda para serviços e produtos | Margem Forte",
    description:
      "Descubra quanto cobrar com materiais, mão de obra, custos fixos, DAS ou impostos sobre a venda. Compare com seu preço atual e salve o orçamento.",
  },
  "/faq": {
    title: "Como calcular o preço de um serviço e os impostos | Margem Forte",
    description:
      "Entenda o DAS do MEI, a alíquota do Simples Nacional, o valor da hora e a diferença entre margem e acréscimo.",
  },
};
const publisher = {
  "@type": "Organization",
  name: "A1 Lab",
  url: "https://a1lab.com.br/",
  sameAs: "https://thea1lab.com/",
  logo: base + "/brand/logo-21-09.svg",
};
const website = {
  "@type": "WebSite",
  "@id": base + "/#website",
  name: "Margem Forte",
  url: base + "/",
  inLanguage: "pt-BR",
  publisher,
};
export function PageMetadata() {
  const { pathname } = useLocation();
  const tool = tools.find((t) => t.path === pathname);
  const post = posts.find((p) => p.path === pathname);
  const page = post
    ? { title: post.title + " | Margem Forte", description: post.description }
    : tool
      ? { title: tool.title + " | Margem Forte", description: tool.description }
      : pages[pathname as keyof typeof pages];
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
  const slug = pathname.split("/").pop() || "margem";
  const image = base + "/social/" + slug + ".png";
  const data = {
    "@context": "https://schema.org",
    url,
    image,
    isPartOf: website,
    description: page.description,
    inLanguage: "pt-BR",
    publisher,
    ...(post
      ? {
          "@type": "BlogPosting",
          headline: post.title,
          author: publisher,
          datePublished: post.published,
          dateModified: post.published,
          mainEntityOfPage: url,
          isAccessibleForFree: true,
          isPartOf: {
            "@type": "Blog",
            url: base + "/blog",
            name: "Gestão na prática",
          },
        }
      : pathname === "/blog"
        ? {
            "@type": "Blog",
            name: "Gestão na prática",
            blogPost: posts.map((p) => ({
              "@type": "BlogPosting",
              headline: p.title,
              url: base + p.path,
              datePublished: p.published,
            })),
          }
        : pathname === "/" || pathname === "/calculadora/preco-de-venda" || tool
          ? {
              "@type": "WebApplication",
              name: tool?.title ?? page.title.split(" | ")[0],
              applicationCategory: "BusinessApplication",
              operatingSystem: "Any",
              isAccessibleForFree: true,
              offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
              featureList: tool
                ? tool.fields.map((field) => field[1])
                : pathname === "/"
                  ? [
                      "Margem de lucro em porcentagem",
                      "Lucro ou prejuízo em reais",
                      "Preço de venda para a margem desejada",
                      "Impostos sobre a venda",
                    ]
                  : [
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
            }),
  };
  return (
    <Helmet>
      <title>{page.title}</title>
      <link rel="canonical" href={url} />
      <meta name="description" content={page.description} />
      <meta property="og:site_name" content="Margem Forte" />
      <meta property="og:type" content={post ? "article" : "website"} />
      {post && (
        <meta property="article:published_time" content={post.published} />
      )}
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={page.title} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={url} />
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
  );
}
