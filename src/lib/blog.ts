import type { Tool } from "./tools";

const cash = [
  "Sebrae RN · Fluxo de caixa, precificação e capital de giro",
  "https://blog.rn.sebrae.com.br/gestao-financeira-para-pequenos-negocios/",
];
const balance = [
  "Sebrae RN · Ponto de equilíbrio",
  "https://blog.rn.sebrae.com.br/indicadores-de-desempenho-para-mei/#ponto-de-equilibrio",
];
const owner = [
  "Sebrae · Como definir o pró-labore dos sócios",
  "https://meuatendimento.sebrae.com.br/sites/PortalSebrae/ufs/ap/artigos/como-definir-o-valor-da-retirada-de-pro-labore-dos-socios%2C6570ace85e4ef510VgnVCM1000004c00210aRCRD",
];

type Edition = {
  slug: string;
  title: string;
  description: string;
  week?: string;
  published: string;
  intro: string;
  question: string;
  explanation: string;
  ledger: string[][];
  heading: string;
  steps: string[];
  tool: Tool["kind"] | "main" | "margin";
  action: string;
  source: string[];
  related: number[];
};

const editions: Edition[] = [
  {
    slug: "empresa-vende-mas-nao-sobra-dinheiro",
    week: "2026-10-17",
    published: "2026-12-19",
    title: "Minha empresa vende muito, mas nunca sobra dinheiro. Por quê?",
    description:
      "Acompanhe uma venda de R$ 5 mil do pedido ao recebimento e descubra em que dia o dinheiro pode faltar, mesmo com lucro.",
    intro:
      "Na segunda-feira, uma gráfica fechou um pedido de R$ 5.000. Na sexta, faltaram R$ 800 para pagar o papel. No orçamento, a conta fechava. O que faltava naquela folha era a data de cada pagamento.",
    question: "Em que dia o saldo fica negativo?",
    explanation:
      "Vamos supor que a gráfica tenha R$ 1.200 em caixa. O fornecedor cobra R$ 2.000 no dia 5, os demais gastos do pedido somam R$ 1.500 no dia 12 e o cliente paga no dia 30. Veja o saldo projetado sem outras movimentações.",
    ledger: [
      ["Saldo inicial", "R$ 1.200"],
      ["Dia 5 · Compra do papel", "−R$ 800"],
      ["Dia 12 · Demais pagamentos", "−R$ 2.300"],
      ["Dia 30 · Recebimento", "R$ 2.700"],
    ],
    heading: "O que muda se o cliente der um sinal?",
    steps: [
      "A venda gera R$ 5.000 de faturamento e deixa R$ 1.500 de lucro, considerando todos os gastos do exemplo. Já o fluxo de caixa mostra que a gráfica precisa conseguir R$ 2.300 antes de receber. Se aceitar outro pedido igual nas mesmas datas, vai precisar adiantar ainda mais dinheiro.",
      "Um sinal de R$ 2.300 antes do dia 5 cobriria o intervalo. No dia 30, entrariam os R$ 2.700 restantes. O lucro seria o mesmo, mas a gráfica conseguiria pagar o fornecedor em dia. Outra saída seria negociar o vencimento do papel e recalcular os saldos.",
      "Pegue os próximos 30 dias e anote cada entrada e saída na data prevista, inclusive retiradas dos sócios. Circule o menor saldo. Se o dinheiro continuar diminuindo depois que todos pagarem, confira quanto sobra por pedido e quanto sai em retiradas. São problemas diferentes e cada um pede uma conversa diferente.",
    ],
    tool: "main",
    action: "Conferir o lucro de um pedido",
    source: cash,
    related: [6, 2],
  },
  {
    slug: "separar-dinheiro-pessoal-e-da-empresa",
    week: "2026-10-24",
    published: "2026-12-19",
    title: "Como separar o dinheiro da empresa do dinheiro pessoal",
    description:
      "Aprenda a identificar retiradas, reembolsos e gastos do negócio no extrato, mesmo que você ainda use uma conta só.",
    intro:
      "Você recebeu R$ 900 por um conserto. No caminho de volta, pagou R$ 180 no mercado com o cartão da oficina. À noite, comprou uma peça de R$ 70 no seu cartão pessoal. Quanto custou o conserto?",
    question: "O que pertence à oficina?",
    explanation:
      "Comece pelo destino do dinheiro. A peça entrou no serviço, mesmo que tenha saído do seu bolso. A compra do mercado foi para casa. Veja como registrar as quatro movimentações quando a oficina devolve os R$ 70.",
    ledger: [
      ["Cliente pagou R$ 900", "Receita da oficina"],
      ["Mercado de R$ 180", "Retirada pessoal"],
      ["Peça de R$ 70", "Custo do serviço"],
      ["Devolução de R$ 70", "Reembolso"],
    ],
    heading: "Como arrumar o extrato sem refazer o ano inteiro",
    steps: [
      "Baixe o extrato e a fatura dos últimos sete dias. Ao lado de cada lançamento, escreva quem pagou, para que serviu e onde está o comprovante. Separe os itens sobre os quais ainda tem dúvida. Uma transferência entre duas contas da oficina pode parecer uma venda se você olhar só o extrato de destino.",
      "Na oficina, sobraram R$ 830 da venda antes dos demais gastos. Depois do mercado e do reembolso, o saldo da conta da empresa aumentou R$ 650. Se lançar o reembolso como uma segunda compra da peça, você vai contar o custo duas vezes.",
      "Para a próxima semana, escolha uma conta e um cartão para o negócio. Atualize a chave Pix nos orçamentos e combine uma data para a retirada pessoal. Leve o registro das retiradas ao contador para definir como tratar cada uma. Se precisar pagar algo da empresa por fora, fotografe o recibo na hora.",
    ],
    tool: "mei",
    action: "Calcular o preço com os custos do MEI",
    source: cash,
    related: [3, 10],
  },
  {
    slug: "quanto-ganhar-como-dono-pro-labore",
    week: "2026-10-31",
    published: "2026-12-19",
    title: "Quanto eu deveria ganhar como dono da minha empresa?",
    description:
      "Estime um pró-labore a partir do trabalho que você faz e teste se o caixa consegue pagar esse valor nos meses mais fracos.",
    intro:
      "Imagine que você precise se afastar da empresa por um mês. Quem faria os orçamentos, atenderia os clientes e entregaria os pedidos? Quanto custaria manter esse trabalho em dia? Essas perguntas ajudam a dar um valor às suas horas.",
    question: "Quanto custa substituir o seu trabalho?",
    explanation:
      "Durante uma semana, registre o tempo gasto em cada função. Depois estime o mês e procure referências locais para trabalhos parecidos. Neste exemplo, uma designer também vende e cuida das cobranças. Os valores por hora são fictícios.",
    ledger: [
      ["Criação · 60 h × R$ 50", "R$ 3.000"],
      ["Vendas · 20 h × R$ 35", "R$ 700"],
      ["Administração · 20 h × R$ 25", "R$ 500"],
      ["Referência mensal", "R$ 4.200"],
    ],
    heading: "Teste a retirada no mês mais fraco",
    steps: [
      "O pró-labore remunera o trabalho do sócio. A distribuição de lucros depende do resultado apurado e das regras que se aplicam à empresa. Para saber quanto você receberia líquido e quanto a empresa gastaria no total, peça ao contador uma simulação com os encargos e descontos aplicáveis.",
      "Suponha que o custo total simulado seja R$ 4.600. Se em um mês fraco entram R$ 8.000 e os outros pagamentos somam R$ 4.000, faltam R$ 600. Volte aos últimos doze meses e veja se é uma queda sazonal que o caixa consegue cobrir ou se a diferença se repete.",
      "Compare também o valor líquido com as despesas da sua casa. Se a conta não fechar, reveja os preços e as horas que consegue vender antes de assumir uma retirada maior. Ao fazer o orçamento, confira se suas horas já estão incluídas no pró-labore rateado. Contá-las de novo como mão de obra inflaria o preço.",
    ],
    tool: "freelancer",
    action: "Estimar o valor das horas faturáveis",
    source: owner,
    related: [2, 4],
  },
  {
    slug: "como-saber-se-cobro-barato-pelo-servico",
    week: "2026-11-07",
    published: "2026-12-19",
    title: "Como saber se estou cobrando barato demais pelo meu serviço",
    description:
      "Refaça um orçamento com horas reais, custos fixos e impostos. Descubra quanto uma revisão extra pode custar à sua margem.",
    intro:
      "O cliente aprovou R$ 600 por uma apresentação. Você reservou oito horas para fazer os slides. Depois vieram uma reunião de duas horas e duas rodadas de ajustes. Quando enviou a versão final, já tinha trabalhado 14 horas.",
    question: "Quanto vale cada hora que você consegue vender?",
    explanation:
      "Suponha que você precise de R$ 4.000 por mês para cobrir seu trabalho e as despesas fixas. Das 160 horas disponíveis, 60 vão para propostas, estudo e administração. As 100 horas restantes precisam render R$ 40 cada, antes dos impostos e do lucro. Veja o resultado com uma alíquota ilustrativa de 6%.",
    ledger: [
      ["Preço combinado", "R$ 600"],
      ["14 horas × R$ 40", "−R$ 560"],
      ["Impostos de 6%", "−R$ 36"],
      ["Sobra do projeto", "R$ 4"],
    ],
    heading: "O que mudar na próxima proposta",
    steps: [
      "Com oito horas de trabalho, teriam sobrado R$ 244. As seis horas extras consumiram R$ 240. Se a maioria das entregas exige essas revisões, faz sentido incluí-las na estimativa inicial.",
      "Para manter 20% de margem com 6% de impostos, restam 74% do preço para cobrir os R$ 560. Divida R$ 560 por 0,74 e arredonde para cima. O orçamento passa para R$ 756,76. Use sua alíquota efetiva e evite somar de novo as despesas fixas já incluídas na hora.",
      "Abra os três últimos projetos. Compare horas previstas e realizadas por etapa. Se o atraso se concentra nas aprovações, combine quem reúne os comentários e quantas rodadas entram na proposta. Antes de começar uma revisão adicional, informe preço e prazo e aguarde o aceite.",
    ],
    tool: "freelancer",
    action: "Calcular minha hora e o preço do projeto",
    source: cash,
    related: [8, 5],
  },
  {
    slug: "desconto-de-10-por-cento-no-lucro",
    week: "2026-11-14",
    published: "2026-12-19",
    title: "O desconto de 10% que pode acabar com 40% do seu lucro",
    description:
      "Veja o que acontece com uma venda de R$ 160 quando o cliente pede 10% de desconto e calcule até onde negociar.",
    intro:
      '"Se eu fechar agora, você tira 10%?" Antes de responder, faça a conta em reais. Em uma venda de R$ 160, o cliente quer pagar R$ 16 a menos. Quanto desses R$ 16 você consegue economizar na entrega?',
    question: "De onde saem os R$ 16?",
    explanation:
      "Neste exemplo, entregar o pedido custa R$ 120, com todas as despesas incluídas. Nenhum custo varia com o preço. Por isso, cada real de desconto sai inteiro do lucro.",
    ledger: [
      ["Lucro inicial · R$ 160 menos R$ 120", "R$ 40"],
      ["Preço com 10% de desconto", "R$ 144"],
      ["Lucro depois do desconto", "R$ 24"],
      ["Queda do lucro · R$ 16 ÷ R$ 40", "40%"],
    ],
    heading: "Quanto dá para ceder?",
    steps: [
      "Se a sua meta é guardar 20% do preço como lucro, os R$ 120 podem ocupar até 80% da venda. Divida R$ 120 por 0,80. O menor preço que atende à meta é R$ 150. Você pode ceder R$ 10, ou 6,25% do valor inicial.",
      'Uma resposta possível seria "Consigo fazer por R$ 150 com a entrega combinada. Se você puder retirar aqui, posso verificar quanto economizamos no frete." Para aceitar os R$ 144 mantendo a margem, o custo teria de cair para R$ 115,20. A retirada precisa economizar pelo menos R$ 4,80.',
      "Se você paga comissão, taxa de cartão ou imposto proporcional à venda, recalcule esses valores sobre o novo preço. Confira também quando o dinheiro entra. Um desconto por pagamento antecipado pode ajudar no caixa, mas vale saber quanto ele custa antes de oferecê-lo.",
    ],
    tool: "discount",
    action: "Simular o desconto pedido pelo cliente",
    source: cash,
    related: [4, 7],
  },
  {
    slug: "reserva-financeira-da-empresa",
    week: "2026-11-21",
    published: "2026-12-19",
    title: "Quanto dinheiro minha empresa precisa ter em reserva?",
    description:
      "Simule um atraso de cliente e uma queda nas vendas para estimar quanto dinheiro precisa ficar disponível para a empresa.",
    intro:
      "Seu maior cliente avisou que vai pagar com 30 dias de atraso. O aluguel vence amanhã. Se você conseguir dizer quais contas ainda consegue pagar e até quando, já tem um ponto de partida para calcular sua reserva.",
    question: "Qual é o tamanho do intervalo que você precisa cobrir?",
    explanation:
      "Vamos projetar dois meses fracos em uma oficina. O aluguel, a folha e as outras contas essenciais somam R$ 8.000 por mês. Os recebimentos mais prováveis caem para R$ 5.000 mensais. No primeiro mês, uma máquina ainda precisa de um conserto de R$ 1.200.",
    ledger: [
      ["Falta no primeiro mês, com conserto", "R$ 4.200"],
      ["Falta no segundo mês", "R$ 3.000"],
      ["Reserva necessária nesse cenário", "R$ 7.200"],
      ["Já disponível para imprevistos", "R$ 2.000"],
    ],
    heading: "Quando a meta de R$ 7.200 pode ser baixa demais?",
    steps: [
      "Faltam R$ 5.200 para cobrir esse cenário. Se você puder separar R$ 650 por mês, levará oito meses para atingir a meta. Antes de assumir esse compromisso, distribua os vencimentos por dia. Se todas as contas vencerem antes dos recebimentos, o saldo mais baixo pode exigir uma reserva maior.",
      "Faça uma segunda simulação sem o maior cliente. Se os recebimentos caírem para R$ 3.000 mensais durante os dois meses, com o mesmo conserto, a necessidade sobe para R$ 11.200. O peso desse cliente ajuda a decidir qual cenário merece mais atenção.",
      "Separe os pagamentos já previstos, como impostos e férias, do dinheiro livre para imprevistos. Defina em que situações a equipe pode usar a reserva, quem autoriza e como o valor será reposto. Refaça a conta quando assumir uma parcela longa, contratar alguém ou perder um contrato importante.",
    ],
    tool: "main",
    action: "Rever quanto sobra por serviço",
    source: cash,
    related: [1, 9],
  },
  {
    slug: "ponto-de-equilibrio-quantas-vendas-por-mes",
    week: "2026-11-28",
    published: "2026-12-19",
    title: "Quantas vendas preciso fazer por mês para não ter prejuízo?",
    description:
      "Calcule o ponto de equilíbrio em vendas por mês e por dia. Veja como um desconto altera a meta e se ela cabe na agenda.",
    intro:
      "Uma oficina tem 20 dias de atendimento no mês e consegue fazer até três instalações por dia. O dono quer oferecer um desconto para ocupar os horários vagos. Mesmo com a agenda cheia, será que ele paga todas as contas?",
    question: "Quanto cada venda deixa para pagar os gastos fixos?",
    explanation:
      "Uma instalação custa R$ 200 para o cliente. Material, deslocamento, taxas e impostos que variam com a venda somam R$ 120. Sobram R$ 80 para cobrir os gastos fixos. Esse valor é a margem de contribuição por instalação.",
    ledger: [
      ["Gastos fixos mensais", "R$ 4.000"],
      ["Contribuição por instalação", "R$ 80"],
      ["Ponto de equilíbrio · R$ 4.000 ÷ R$ 80", "50 vendas"],
      ["Faturamento com 50 instalações", "R$ 10.000"],
    ],
    heading: "O desconto cabe na agenda?",
    steps: [
      "A oficina precisa fazer em média 2,5 instalações por dia. Pode alternar dias com duas e três. Se fizer 60 no mês, o resultado será de R$ 800, porque as dez instalações além do ponto de equilíbrio contribuem com R$ 80 cada.",
      "Agora reduza o preço para R$ 180. Supondo que os gastos variáveis continuem em R$ 120, cada serviço deixa R$ 60. Dividindo R$ 4.000 por R$ 60 e arredondando para cima, chegamos a 67 instalações. A oficina só consegue fazer 60. Mesmo lotada, perderia R$ 400.",
      "Para repetir a conta, separe os custos que já existem antes da primeira venda daqueles que surgem a cada pedido. Se você vende serviços diferentes, some a contribuição de todos e divida pela quantidade de pedidos. Essa média serve de referência enquanto a proporção de cada serviço se mantiver parecida.",
    ],
    tool: "markup",
    action: "Testar um novo preço com markup",
    source: balance,
    related: [5, 9],
  },
  {
    slug: "custos-invisiveis-da-empresa",
    week: "2026-12-05",
    published: "2026-12-19",
    title: "Os custos invisíveis que estão consumindo o lucro da sua empresa",
    description:
      "Use uma encomenda de brigadeiros para localizar desperdício, tempo de preparo e gastos pequenos que ficaram fora do orçamento.",
    intro:
      "Uma receita rende 50 brigadeiros. Dois ficam para degustação e outros três saem fora do padrão. Se a planilha divide a receita por 50 e você só pode vender 45, quem paga pelos cinco que faltaram?",
    question: "Quanto custou a última receita de verdade?",
    explanation:
      "A confeiteira anotou R$ 30 de ingredientes e R$ 5 de forminhas. Parecia que cada doce custava R$ 0,70. Na encomenda seguinte, ela marcou o tempo desde o início do preparo até terminar a limpeza e incluiu o gás.",
    ledger: [
      ["Ingredientes e embalagens", "R$ 35"],
      ["Preparo e limpeza · 1,5 h × R$ 20", "R$ 30"],
      ["Gás e outros gastos", "R$ 5"],
      ["Custo por doce vendável · R$ 70 ÷ 45", "≈ R$ 1,56"],
    ],
    heading: "Procure o gasto onde o trabalho acontece",
    steps: [
      "A R$ 2 por unidade, as 45 vendas rendem R$ 90. Sobram R$ 20 antes de taxas e despesas fixas. Pela conta antiga, a expectativa era vender 50 e ficar com R$ 65. A diferença de R$ 45 vem de R$ 35 em custos esquecidos e R$ 10 em vendas que não aconteceram.",
      "Na próxima encomenda, deixe uma folha perto da bancada. Marque quantas unidades saíram, quantas foram vendidas e o motivo das perdas. Cronometre também a compra de insumos, a montagem das caixas e a ida até a transportadora. Em serviços, faça o mesmo com as revisões e as visitas de retorno.",
      "Compare três entregas. Se a perda se repete, use o rendimento real para orçar e teste uma mudança no preparo. Se o gasto é mensal, como a assinatura do sistema de pedidos, divida-o entre as encomendas uma única vez. Confira se ele já entrou no valor da hora.",
    ],
    tool: "brigadeiro",
    action: "Calcular o preço por brigadeiro e por cento",
    source: cash,
    related: [4, 7],
  },
  {
    slug: "quando-contratar-um-funcionario",
    week: "2026-12-12",
    published: "2026-12-19",
    title:
      "Quando vale a pena contratar alguém para trabalhar na minha empresa?",
    description:
      "Compare o custo mensal da contratação com os pedidos extras que a equipe conseguiria entregar e simule os meses de treinamento.",
    intro:
      "Você recusou seis pedidos neste mês porque a agenda estava cheia. Dá vontade de contratar alguém amanhã. Antes de abrir a vaga, volte às seis conversas. Quantos clientes aceitariam seu preço se você tivesse prazo para entregar?",
    question: "Quantos pedidos a mais pagariam a contratação?",
    explanation:
      "Peça ao contador uma estimativa do custo mensal completo, considerando salário, encargos, benefícios, férias e décimo terceiro conforme o contrato. Inclua equipamentos e ferramentas. Vamos usar um custo mensal hipotético de R$ 3.600 e uma contribuição de R$ 450 por pedido depois dos gastos variáveis.",
    ledger: [
      ["Custo mensal adicional", "R$ 3.600"],
      ["Contribuição de seis pedidos", "R$ 2.700"],
      ["Diferença com seis pedidos", "−R$ 900"],
      ["Pedidos extras para cobrir o custo", "8 por mês"],
    ],
    heading: "E se a nova pessoa liberar o seu tempo?",
    steps: [
      "Imagine que alguém assuma o atendimento e libere 40 horas suas por mês. Se uma entrega exige cinco horas, cabem oito pedidos extras. Com oito vendas, o ganho cobre exatamente o custo da vaga. Se parte desse tempo for usada para orientar a equipe, a capacidade inicial será menor.",
      "Projete a adaptação. Com três pedidos extras no primeiro mês e seis no segundo, faltarão R$ 2.250 e R$ 900, respectivamente. A empresa terá de financiar R$ 3.150 nesse período, além dos gastos iniciais e de eventuais atrasos dos clientes.",
      "Durante quatro semanas, registre os pedidos perdidos, o motivo e a etapa que atrasou. Se a espera está na aprovação do cliente, mais produção dificilmente resolverá. Se há demanda recorrente e falta gente para entregar, use os registros para descrever a função e confirme as condições da contratação com um profissional.",
    ],
    tool: "freelancer",
    action: "Estimar quantas horas consigo faturar",
    source: balance,
    related: [6, 7],
  },
  {
    slug: "organizar-financas-da-empresa-em-30-minutos",
    week: "2026-12-19",
    published: "2026-12-19",
    title: "Como organizar as finanças da sua empresa em 30 minutos por semana",
    description:
      "Um roteiro de meia hora para conferir o extrato, antecipar faltas de caixa, revisar uma venda e decidir o que fazer na segunda-feira.",
    intro:
      "Na sexta-feira, o banco mostra R$ 3.200. Na segunda vencem R$ 3.800 em boletos e o cliente prometeu pagar R$ 2.000 na quarta. O que você consegue resolver hoje para evitar que faltem R$ 600 na segunda?",
    question: "O que abrir antes de começar?",
    explanation:
      "Separe o extrato da empresa, a lista de contas a pagar e a receber e o orçamento de um serviço entregue nesta semana. Se você já mantém os lançamentos em dia, reserve meia hora para revisar os números. Use o roteiro abaixo como pauta.",
    ledger: [
      ["0 a 5 min", "Conferir o extrato"],
      ["5 a 15 min", "Projetar o caixa"],
      ["15 a 25 min", "Revisar uma venda"],
      ["25 a 30 min", "Combinar uma ação"],
    ],
    heading: "Como conduzir a revisão de sexta-feira",
    steps: [
      "Nos primeiros cinco minutos, compare o saldo do banco com o controle da empresa. Marque um Pix sem identificação ou uma tarifa esquecida. Se houver muitos lançamentos pendentes, reserve outro horário para conciliar o restante e deixe claro o que ainda precisa ser confirmado.",
      "Nos dez minutos seguintes, distribua os próximos 14 dias de pagamentos e recebimentos por data. No exemplo, a quarta terminaria com R$ 1.400, mas a segunda ficaria negativa. Ligue para o cliente e pergunte se consegue antecipar R$ 600. Enquanto ele não confirmar, mantenha a data original na previsão.",
      "Depois, escolha um serviço entregue. Compare material, horas e preço com o orçamento salvo. Se a segunda visita consumiu duas horas a mais, anote o motivo. Veja se vale incluir essa visita no próximo orçamento ou pedir fotos antes de sair.",
      "Nos cinco minutos finais, registre uma decisão com responsável e prazo. Por exemplo, 'Ana confirma a antecipação até as 16h de hoje. Se não der certo, fala com o fornecedor ainda hoje sobre o vencimento de segunda.' Abra a próxima revisão conferindo se o combinado aconteceu.",
    ],
    tool: "main",
    action: "Simular e salvar um orçamento para revisar",
    source: cash,
    related: [1, 8],
  },
  {
    slug: "como-calcular-margem-de-lucro-mensal",
    published: "2026-12-20",
    title: "Como calcular a margem de lucro do mês com vendas diferentes",
    description:
      "Uma venda deixou 50% de lucro e outra, 10%. Veja por que a margem do mês foi de 14% e faça a conta com o faturamento e os gastos da sua empresa.",
    intro:
      "Na sexta-feira, uma gráfica entregou dois pedidos. Nos cartões de visita, metade do preço ficou como lucro. Nos catálogos, sobrou um décimo. Ao fechar o mês, a dona da gráfica fez a média de 50% e 10% e chegou a 30%. Se fosse assim, ela teria R$ 300 de lucro. Quando somou os valores em reais, encontrou R$ 140. Onde foram parar os outros R$ 160?",
    question: "Quanto cada pedido pesou no faturamento?",
    explanation:
      "Vamos supor que esses tenham sido os únicos pedidos do mês e que os custos já incluam os impostos e a parte de cada pedido nas despesas fixas. Os cartões saíram por R$ 100 e custaram R$ 50. Já os catálogos saíram por R$ 900 e custaram R$ 810.",
    ledger: [
      ["Lucro nos cartões · 50% de R$ 100", "R$ 50"],
      ["Lucro nos catálogos · 10% de R$ 900", "R$ 90"],
      ["Lucro do mês", "R$ 140"],
      ["Margem · R$ 140 ÷ R$ 1.000 × 100", "14%"],
    ],
    heading: "Como fazer a conta no fechamento do mês",
    steps: [
      "Os R$ 160 de diferença nunca entraram na conta. Ao tirar a média simples, a dona da gráfica deu o mesmo peso aos dois pedidos. Só que os catálogos responderam por nove de cada dez reais vendidos. Por isso a margem do mês ficou bem mais perto de 10% do que de 50%.",
      "Some as vendas do mês, descontando cancelamentos, devoluções e descontos concedidos. Depois reúna os gastos do mesmo período. Na gráfica, o faturamento foi de R$ 1.000 e os gastos somaram R$ 860. Subtraia os gastos do faturamento para encontrar o lucro. Divida o lucro pelo faturamento e multiplique por 100.",
      "Se você já dividiu o aluguel entre os pedidos, somar a conta de aluguel de novo vai reduzir o lucro duas vezes. Se preferir fechar o mês sem fazer esse rateio, some os custos diretos de todos os pedidos e acrescente as despesas mensais e os impostos uma única vez.",
      "Use o mesmo período para vendas e gastos. Se o cliente dos catálogos só pagar no mês seguinte, anote a data prevista no fluxo de caixa. Isso ajuda a explicar por que a gráfica pode ter lucro e ainda precisar de dinheiro para comprar papel.",
      "Antes de trocar os catálogos por pedidos menores, confira também o tempo de produção. Se os cartões tomaram uma hora e os catálogos três, a gráfica ganhou R$ 50 por hora nos cartões e R$ 30 por hora nos catálogos. Quando a agenda está cheia, essa diferença ajuda a decidir qual orçamento rever primeiro.",
    ],
    tool: "margin",
    action: "Calcular a margem de uma venda",
    source: [
      "Sebrae RN · Margem de lucro",
      "https://blog.rn.sebrae.com.br/indicadores-de-desempenho-para-mei/#margem-de-lucro",
    ],
    related: [1, 10],
  },
];

export const posts = editions.map((edition, index) => ({
  ...edition,
  number: index + 1,
  path: "/blog/" + edition.slug,
}));
export type Post = (typeof posts)[number];
export const newest = [...posts].reverse();
export const formatDate = (date: string) => date.split("-").reverse().join("/");
