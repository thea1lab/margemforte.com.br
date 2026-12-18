import { ArrowUpRight, Plus } from "lucide-react";

type Example = { price: string; profit: string; direct: string };

export function ManagementGuide({ example }: { example?: Example }) {
  const topics = [
    {
      title: "Consigo pagar as contas antes de receber?",
      context: example ? (
        <>
          Pelo preço sugerido de <strong>{example.price}</strong>, o lucro
          estimado é de <strong>{example.profit}</strong>. Se você pagar os
          custos diretos hoje e receber em 30 dias, precisará cobrir{" "}
          <strong>{example.direct}</strong> até lá, além das contas que vencerem
          nesse período.
        </>
      ) : (
        "Um serviço pode dar lucro e ainda faltar dinheiro para comprar o material se o cliente só pagar depois da entrega."
      ),
      action:
        "Marque no calendário as datas de pagamento e recebimento. Se o saldo ficar negativo em algum dia, negocie um sinal com o cliente ou um prazo maior com o fornecedor antes de fechar o pedido.",
      source: "Sebrae · Fluxo de caixa (PDF)",
      href: "https://sebrae.com.br/Sebrae/Portal%20Sebrae/UFs/RJ/Anexos/GESTAO_FINANCEIRA_Fluxo_caixa.pdf",
    },
    {
      title: "Quanto sobrou depois da entrega?",
      context:
        "Um orçamento pode parecer ótimo até você contar a segunda visita, o material extra e as horas de retrabalho.",
      action:
        "Salve a simulação antes de começar. Depois da entrega, reabra o orçamento, informe os custos reais e compare com o preço cobrado. Salve como nova simulação para preservar a original. No próximo serviço, teste uma mudança e confira se a diferença diminuiu.",
      source: "W. Edwards Deming · Ciclo PDSA (em inglês)",
      href: "https://deming.org/explore/pdsa/",
    },
    {
      title: "Por que o cliente escolheu meu serviço?",
      context:
        "Talvez você ache que ganhou o pedido pelo preço, mas o que decidiu a compra foi a possibilidade de entregar na sexta-feira.",
      action:
        'Na próxima entrega, pergunte "O que mais pesou na sua decisão?" e "O que poderia ter sido mais fácil?". Anote as respostas nas palavras do cliente. Antes de oferecer um desconto, veja o que se repete nas conversas.',
      source: "Jeff Bezos · Carta aos acionistas de 2016 (em inglês)",
      href: "https://www.aboutamazon.com/news/company-news/2016-letter-to-shareholders",
    },
    {
      title: "O que merece meu tempo nesta semana?",
      context:
        "Quando a agenda enche, responder a cada mensagem na hora pode ocupar a manhã que você reservou para enviar propostas.",
      action:
        "Escolha um resultado importante para a semana, como retomar três orçamentos em aberto. Reserve um horário para isso e escolha também uma tarefa que pode esperar. Na sexta-feira, confira o que avançou.",
      source: "Peter Drucker · Prioridades (PDF em inglês)",
      href: "https://drucker.institute/wp-content/uploads/2018/08/Reading_Priorites-and-Posteriorities.pdf",
    },
  ];
  return (
    <section
      id="gestao"
      className="management"
      aria-labelledby="management-title"
    >
      <div>
        <h2 id="management-title">Gestão na prática</h2>
        <p>
          Quatro perguntas para revisar o caixa, entender seus clientes e
          planejar a semana.
        </p>
      </div>
      <div>
        {topics.map(({ title, context, action, source, href }, index) => (
          <details key={title} open={index === 0}>
            <summary>
              {title}
              <Plus aria-hidden="true" />
            </summary>
            <p>{context}</p>
            <p>{action}</p>
            <a target="_blank" rel="noopener noreferrer" href={href}>
              <span>Ideia adaptada de {source}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </details>
        ))}
      </div>
    </section>
  );
}
