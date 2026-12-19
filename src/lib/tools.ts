import { maxMargin, quote } from "./margin-math";

export const tools = [
  {
    path: "/calculadora/preco-de-venda-mei",
    kind: "mei",
    name: "Preço de venda MEI",
    title: "Calculadora de preço de venda para MEI",
    description:
      "Descubra quanto cobrar por serviço ou produto. Divida o DAS mensal e as despesas fixas pelas vendas previstas e inclua sua margem de lucro.",
    heading: "Custos e vendas",
    fields: [
      ["cost", "Custo por venda", "100,00"],
      ["sales", "Vendas por mês", "5", "un."],
      ["fixed", "Custos fixos mensais", "0,00"],
      ["das", "DAS mensal", "86,05"],
      ["fee", "Taxa por venda", "0", "%"],
      ["margin", "Margem desejada", "20", "%"],
    ],
    tip: "Use o valor da sua guia. O exemplo de R$ 86,05 considera o MEI prestador de serviços em 2026. Deixe o DAS fora dos custos fixos e informe apenas taxas adicionais, como a do cartão.",
    question: "Como incluir o DAS no preço de cada venda?",
    formula:
      "Divida o DAS e os demais gastos fixos do mês pela quantidade de vendas. Some essas parcelas ao custo direto. Divida o total pela parte do preço que sobra depois da margem e das taxas.",
    example:
      "Com cinco vendas, cada uma cobre R$ 17,21 de um DAS de R$ 86,05. Se o custo direto é R$ 100,00 e não há outras despesas, divida R$ 117,21 por 0,80 para obter 20% de margem. Arredondando para cima, o preço fica em R$ 146,52.",
    caution:
      "Se você faz trabalhos de tamanhos muito diferentes, distribuir o mesmo valor entre eles pode distorcer o orçamento. Experimente calcular por hora de trabalho.",
    promo:
      "Quer gerar orçamentos a partir da sua tabela de custos e acompanhar cada venda?",
  },
  {
    path: "/calculadora/valor-hora-freelancer",
    kind: "freelancer",
    name: "Valor da hora freelancer",
    title: "Calculadora de valor hora para freelancer",
    description:
      "Calcule quanto cobrar por hora e por projeto com base na renda que você quer receber, nas despesas e nas horas que consegue faturar.",
    heading: "Seu mês de trabalho",
    fields: [
      ["income", "Renda mensal desejada", "5.000,00"],
      ["fixed", "Despesas mensais", "700,00"],
      ["reserve", "Reserva mensal", "300,00"],
      ["hours", "Horas faturáveis por mês", "100", "h"],
      ["fee", "Impostos e taxas", "0", "%"],
      ["project", "Horas do projeto", "12", "h"],
    ],
    tip: "Conte só as horas que você cobra dos clientes. Inclua ferramentas e despesas fixas no total mensal. Use a reserva para planejar férias ou períodos sem projetos.",
    question: "Quais horas entram no cálculo?",
    formula:
      "Some a renda desejada, as despesas e a reserva. Divida pela fração da receita que fica após os impostos e as taxas. Divida essa meta de faturamento pelas horas que você consegue vender no mês.",
    example:
      "Se você trabalha 160 horas, mas usa 60 em propostas, reuniões internas e administração, restam 100 horas faturáveis. Para cobrir R$ 6.000,00 por mês sem taxas, cobre R$ 60,00 por hora. Um trabalho de 12 horas sai por R$ 720,00.",
    caution:
      "Se o projeto exige uma licença ou uma viagem exclusiva, orce esse gasto à parte. Para MEI, inclua o DAS uma vez nas despesas mensais.",
    promo:
      "Quer transformar as horas registradas pela equipe em propostas e cobranças?",
  },
  {
    path: "/calculadora/preco-de-brigadeiro",
    kind: "brigadeiro",
    name: "Preço do brigadeiro",
    title: "Calculadora de preço de brigadeiro",
    description:
      "Calcule quanto cobrar por brigadeiro e pelo cento. Inclua ingredientes, embalagens, tempo de preparo e o rendimento real da receita.",
    heading: "Uma receita de brigadeiro",
    fields: [
      ["ingredients", "Ingredientes", "30,00"],
      ["packaging", "Embalagens e forminhas", "5,00"],
      ["hours", "Tempo de preparo", "1,5", "h"],
      ["hourly", "Valor da sua hora", "20,00"],
      ["other", "Gás e outros custos", "5,00"],
      ["yield", "Brigadeiros para venda", "50", "un."],
      ["fee", "Impostos e taxas", "0", "%"],
      ["margin", "Margem desejada", "30", "%"],
    ],
    tip: "Informe os gastos da receita inteira. Conte só os doces que poderá vender, descontando perdas e amostras. Meia hora equivale a 0,5 h.",
    question: "Quanto cobrar pelo cento de brigadeiros?",
    formula:
      "Multiplique o tempo de preparo pelo valor da hora. Some ingredientes, embalagens e demais custos da receita. Calcule o preço do lote com a margem e as taxas, divida pelo rendimento e arredonde para cima antes de multiplicar por 100.",
    example:
      "Uma receita que custa R$ 70,00 e rende 50 doces tem custo unitário de R$ 1,40. Com margem de 30% e sem taxas, cada brigadeiro sai por R$ 2,00. O cento custa R$ 200,00.",
    caution:
      "Se a caixa para festas custa mais que as embalagens individuais, ajuste o custo da receita antes de enviar a proposta. O preço do cento pressupõe o mesmo custo por doce.",
    promo:
      "Precisa atualizar os preços das receitas quando um ingrediente muda de valor?",
  },
  {
    path: "/calculadora/markup",
    kind: "markup",
    name: "Markup",
    title: "Calculadora de markup e margem de lucro",
    description:
      "Descubra o multiplicador do custo, o markup percentual e o preço de venda para alcançar sua margem depois de impostos e comissões.",
    heading: "Custo e margem",
    fields: [
      ["cost", "Custo total por unidade", "80,00"],
      ["fee", "Impostos sobre a venda", "0", "%"],
      ["commission", "Comissões e taxas", "0", "%"],
      ["margin", "Margem desejada", "20", "%"],
    ],
    tip: "Some ao custo a parcela das despesas fixas de cada unidade. Informe nos percentuais só os valores que incidem sobre o preço da venda.",
    question: "Qual a diferença entre markup e margem?",
    formula:
      "O markup multiplicador é o preço dividido pelo custo. Para encontrar o fator necessário, divida 1 pela fração do preço que sobra após reservar impostos, comissões e lucro. O markup percentual mede o acréscimo sobre o custo. A margem mede o lucro sobre a venda.",
    example:
      "Se o custo é R$ 80,00 e o preço é R$ 100,00, o multiplicador é 1,25 e o acréscimo é de 25%. Sem taxas, os R$ 20,00 de lucro representam 20% da venda. Aplicar apenas 20% sobre o custo daria R$ 96,00 e uma margem de 16,67%.",
    caution:
      "Use o preço sugerido para cobrar. O multiplicador exibido é arredondado e pode gerar uma pequena diferença se for aplicado manualmente.",
    promo:
      "Quer recalcular o preço do catálogo inteiro quando um fornecedor muda a tabela?",
  },
  {
    path: "/calculadora/desconto-maximo",
    kind: "discount",
    name: "Desconto máximo",
    title: "Calculadora de desconto máximo",
    description:
      "Veja quanto desconto você pode dar sem comprometer a margem desejada. Simule a proposta do cliente e confira quanto sobra de lucro.",
    heading: "Negociação com o cliente",
    fields: [
      ["price", "Preço atual", "160,00"],
      ["cost", "Custo total da venda", "120,00"],
      ["fee", "Impostos e taxas", "0", "%"],
      ["margin", "Margem mínima", "20", "%"],
      ["discount", "Desconto pedido", "10", "%"],
    ],
    tip: "Inclua os custos fixos e variáveis em reais. Informe separadamente os percentuais cobrados sobre o preço final. Para calcular o limite sem prejuízo, use margem mínima de 0%.",
    question: "Por que 10% de desconto podem reduzir o lucro em 40%?",
    formula:
      "Calcule o preço mínimo que cobre o custo, os impostos e a margem. Subtraia esse preço do preço atual e divida a diferença pelo preço atual. O percentual máximo é arredondado para baixo para preservar a meta.",
    example:
      "Se você vende por R$ 160,00 e gasta R$ 120,00 sem outras taxas, o lucro é R$ 40,00. Com 10% de desconto, recebe R$ 144,00 e lucra R$ 24,00. A queda de R$ 16,00 equivale a 40% do lucro inicial.",
    caution:
      "Para manter 20% de margem nesse exemplo, o preço mínimo é R$ 150,00. Isso deixa espaço para até R$ 10,00 de desconto, ou 6,25%.",
    promo:
      "Quer definir limites de desconto por produto e aprovar propostas da equipe?",
  },
] as const;

export type Tool = (typeof tools)[number];
export type Values = Record<string, number>;
export type ToolResult =
  | { label: string; value: string; rows: [string, string][]; note?: string }
  | { error: string };

export const decimal = (n: number) =>
  n.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
const money = (value: number) => "R$ " + decimal(value);
const pct = (value: number) => decimal(value) + "%";
const cents = (n: number) => Math.round(n * 100);

export function calculateTool(tool: Tool, v: Values): ToolResult {
  for (const [key, label, , unit] of tool.fields) {
    const n = v[key];
    if (!Number.isFinite(n) || n < 0 || n > 999999999)
      return {
        error: `Confira o campo “${label}”. Use um valor positivo com até duas casas decimais.`,
      };
    if (unit === "un." && (!Number.isInteger(n) || n < 1))
      return {
        error: `Informe pelo menos uma unidade em “${label}”, sem casas decimais.`,
      };
  }
  const fees = (cents(v.fee) + cents(v.commission ?? 0)) / 100;
  if (fees >= 100)
    return { error: "Os impostos e as taxas devem somar menos de 100%." };
  if (v.margin > maxMargin(fees))
    return {
      error: `Com essas taxas, a margem máxima é ${pct(maxMargin(fees))}. Reserve parte do preço para os custos.`,
    };
  if (tool.kind === "freelancer") {
    if (!v.hours || v.hours > 744)
      return {
        error:
          "Informe as horas que você consegue faturar no mês, entre 0,01 e 744.",
      };
    if (!v.income || !v.project)
      return { error: "Informe a renda desejada e o tempo do projeto." };
    const monthly = cents(v.income) + cents(v.fixed) + cents(v.reserve);
    const billing = Math.ceil((monthly * 10000) / (10000 - cents(fees)));
    const hourly = Math.ceil((billing * 100) / cents(v.hours));
    const total = Math.ceil((hourly * cents(v.project)) / 100);
    return {
      label: "Valor por hora",
      value: money(hourly / 100),
      rows: [
        ["Meta de faturamento mensal", money(billing / 100)],
        ["Impostos e taxas no mês", money((billing - monthly) / 100)],
        ["Horas do projeto", decimal(v.project) + " h"],
        ["Preço do projeto", money(total / 100)],
      ],
    };
  }
  if (tool.kind === "mei" && !v.das)
    return { error: "Informe o valor da sua guia mensal do DAS." };
  if (tool.kind === "discount" && (!v.price || v.discount > 100))
    return {
      error: "Informe um preço positivo e um desconto entre 0% e 100%.",
    };
  if (tool.kind === "brigadeiro" && Boolean(v.hours) !== Boolean(v.hourly))
    return { error: "Preencha o tempo de preparo e o valor da hora juntos." };
  const labor =
    tool.kind === "brigadeiro"
      ? Math.round((cents(v.hours) * cents(v.hourly)) / 100) / 100
      : 0;
  const cost =
    tool.kind === "brigadeiro"
      ? v.ingredients + v.packaging + labor + v.other
      : v.cost;
  const result = quote({
    variableCost: cost,
    fixedCostMonthly: v.fixed ?? 0,
    das: v.das ?? 0,
    jobsPerMonth: v.sales ?? 1,
    desiredMargin: v.margin,
    taxRate: fees,
    serviceValue: v.price ?? 0,
  });
  if (result.error) return { error: result.error };
  const minimum = cents(result.price);
  switch (tool.kind) {
    case "mei":
      return {
        label: "Preço sugerido por venda",
        value: money(result.price),
        rows: [
          ["Custo direto", money(result.direct)],
          ["Custos fixos por venda", money(result.fixed)],
          ["DAS por venda", money(Math.round(cents(v.das) / v.sales) / 100)],
          [
            "Taxa por venda",
            money(Math.round((minimum * cents(fees)) / 10000) / 100),
          ],
          ["Lucro por venda", money(result.profit)],
        ],
      };
    case "brigadeiro": {
      const unitCents = Math.ceil(minimum / v.yield);
      const batch = unitCents * v.yield;
      const profit =
        batch - cents(cost) - Math.round((batch * cents(fees)) / 10000);
      return {
        label: "Preço por brigadeiro",
        value: money(unitCents / 100),
        rows: [
          ["Mão de obra", money(labor)],
          ["Custo da receita", money(cost)],
          ["Custo por doce", money(cost / v.yield)],
          ["Lucro por receita", money(profit / 100)],
          ["Preço do cento", money((unitCents * 100) / 100)],
        ],
      };
    }
    case "markup": {
      const factor = 10000 / (10000 - cents(fees) - cents(v.margin));
      return {
        label: "Markup multiplicador",
        value:
          factor.toLocaleString("pt-BR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 4,
          }) + "×",
        rows: [
          ["Acréscimo sobre o custo", pct((factor - 1) * 100)],
          ["Impostos e comissões", money(result.tax)],
          ["Lucro por unidade", money(result.profit)],
          ["Preço de venda", money(result.price)],
        ],
      };
    }
    case "discount": {
      const current = cents(v.price);
      const offer = Math.round((current * (10000 - cents(v.discount))) / 10000);
      const profit =
        offer - cents(cost) - Math.round((offer * cents(fees)) / 10000);
      return {
        label: "Desconto máximo",
        value: pct(result.discount),
        rows: [
          ["Limite em reais", money(Math.max(0, current - minimum) / 100)],
          ["Preço mínimo", money(result.price)],
          ["Preço com desconto pedido", money(offer / 100)],
          ["Lucro com desconto", money(profit / 100)],
        ],
        note:
          current < minimum
            ? `Seu preço atual já está ${money((minimum - current) / 100)} abaixo da meta, mesmo sem desconto.`
            : offer < minimum
              ? `A proposta fica ${money((minimum - offer) / 100)} abaixo do preço mínimo.`
              : "O desconto pedido preserva a margem mínima.",
      };
    }
  }
}
