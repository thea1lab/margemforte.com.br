import { Link } from "react-router-dom";
import { Contact } from "@/components/layout/Header";
export default function FAQ() {
  return (
    <section className="page">
      <h1>Como calcular o preço de um serviço?</h1>
      <p>
        Comece pelo custo do trabalho. Se uma instalação leva três horas a R$
        50,00 por hora, a mão de obra custa R$ 150,00. Some R$ 70,00 de
        materiais e R$ 20,00 de deslocamento. O custo direto chega a R$ 240,00.
      </p>
      <p>
        Se você gasta R$ 600,00 por mês com despesas fixas e faz dez
        instalações, reserve mais R$ 60,00 por serviço. Agora o custo é de R$
        300,00. Para obter uma margem de 20% com uma alíquota de 5% neste
        exemplo, divida R$ 300,00 por 0,75. O preço de venda fica em R$ 400,00.
        Desse total, R$ 20,00 vão para impostos e R$ 80,00 ficam como lucro.
      </p>
      <p>
        <Link to="/calculadora/preco-de-venda">
          Calcule o preço com seus próprios custos
        </Link>{" "}
        ou confira a{" "}
        <Link to="/calculadora/preco-de-venda#formula">
          fórmula do preço sugerido
        </Link>
        .
      </p>
      <h2 className="faq-heading">
        Perguntas frequentes sobre custos, impostos e lucro
      </h2>
      <details id="impostos" open>
        <summary>Como calcular o imposto do MEI?</summary>
        <p>
          O DAS é mensal. Em 2026, o MEI prestador de serviços em geral paga R$
          81,05 de INSS e R$ 5,00 de ISS. Os 5% do INSS incidem sobre o salário
          mínimo. Para comércio, o ICMS é de R$ 1,00 e, se as duas atividades se
          aplicarem, o total fica em R$ 87,05. Há regras específicas, como as do
          MEI caminhoneiro.
        </p>
        <p>
          Use o valor da sua guia no campo DAS mensal. Com R$ 86,05 e cinco
          serviços por mês, reservamos R$ 17,21 por serviço. Não inclua o DAS
          novamente nos custos fixos.{" "}
          <Link to="/calculadora/preco-de-venda-mei">
            Calcule o preço de venda para MEI
          </Link>
          .
        </p>
        <a
          href="https://www8.receita.fazenda.gov.br/simplesnacional/noticias/NoticiaCompleta.aspx?id=c3b2044c-ff97-432a-b33c-ecf2a3df6dc3"
          target="_blank"
          rel="noreferrer"
        >
          Consultar valores na Receita Federal
        </a>
      </details>
      <details>
        <summary>Qual alíquota usar no Simples Nacional?</summary>
        <p>
          A alíquota efetiva depende da atividade, do anexo e da receita
          acumulada. Consulte sua apuração no PGDAS-D ou peça a alíquota efetiva
          ao contador. Os 6% da simulação inicial são apenas um exemplo. Para
          outro regime, use "Outra alíquota" se souber o percentual aplicável à
          venda.
        </p>
        <a
          target="_blank"
          rel="noreferrer"
          href="https://www8.receita.fazenda.gov.br/simplesnacional/arquivos/manual/PerguntaoSN.pdf"
        >
          Consultar o manual do Simples Nacional
        </a>
      </details>
      <details id="valor-hora">
        <summary>Como calcular o valor da minha hora?</summary>
        <p>
          Divida a remuneração mensal que você deseja pelas horas que consegue
          cobrar. Para receber R$ 4.000 em 100 horas faturáveis, use R$ 40 por
          hora. Em "Editar custos", selecione "Por hora" na mão de obra e
          informe o tempo do serviço. O lucro vem depois de remunerar seu
          trabalho.{" "}
          <Link to="/calculadora/valor-hora-freelancer">
            Calcule o valor da hora freelancer
          </Link>
          .
        </p>
      </details>
      <details>
        <summary>O que entra nos custos fixos?</summary>
        <p>
          Inclua aluguel, internet, contador e outras despesas mensais. A
          calculadora divide o total pela quantidade de serviços que você espera
          fazer no mês. Se eles variam muito em duração, você pode calcular o
          custo por hora separadamente e adicioná-lo como item, sem repetir a
          despesa mensal.
        </p>
      </details>
      <details>
        <summary>Qual a diferença entre margem e acréscimo?</summary>
        <p>
          Com R$ 80 de custos e sem impostos, vender por R$ 100 deixa R$ 20 de
          lucro. Isso equivale a uma margem de 20% sobre a venda e a um
          acréscimo de 25% sobre o custo. Confira os dois valores na{" "}
          <Link to="/">calculadora de margem de lucro</Link> e na{" "}
          <Link to="/calculadora/markup">calculadora de markup</Link>.
        </p>
      </details>
      <details id="desconto">
        <summary>Quanto desconto posso dar?</summary>
        <p>
          Abra "Comparar com meu preço atual" e digite o valor que cobra. Se o
          preço sugerido for R$ 150 e você cobrar R$ 200, pode oferecer até 25%
          de desconto sem ficar abaixo da margem desejada.{" "}
          <Link to="/calculadora/desconto-maximo">
            Simule o desconto do cliente
          </Link>
          .
        </p>
      </details>
      <details>
        <summary>Onde ficam minhas simulações?</summary>
        <p>
          Os valores ficam no navegador deste aparelho. No histórico, exporte o
          arquivo JSON para guardar uma cópia e importe esse arquivo para
          restaurá-la. Limpar os dados do navegador remove o histórico. Os links
          para a A1 Lab identificam a origem do acesso sem enviar os valores
          calculados.
        </p>
      </details>
      <div className="line">
        <Link className="btn green" to="/">
          Voltar à calculadora
        </Link>
        <Contact source="faq" />
      </div>
    </section>
  );
}
