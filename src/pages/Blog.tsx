import { MonthlyMargin } from "@/components/calculator/MonthlyMargin";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Contact, Logo } from "@/components/layout/Header";
import { formatDate, newest, posts, type Post } from "@/lib/blog";
import { tools } from "@/lib/tools";

function editionDate(post: Post) {
  return post.week
    ? "Semana de " + formatDate(post.week)
    : "Publicado em " + formatDate(post.published);
}

function ReadingList({
  items,
  full = false,
}: {
  items: Post[];
  full?: boolean;
}) {
  return (
    <div className="reading-list">
      {items.map((post) => (
        <Link key={post.path} to={post.path}>
          <div>
            {full && <small>{editionDate(post)}</small>}
            <strong>{post.title}</strong>
            {full && <p>{post.description}</p>}
          </div>
          <ArrowRight />
        </Link>
      ))}
    </div>
  );
}

export function BlogLinks({ kind }: { kind?: string }) {
  const items = kind
    ? posts.filter((p) => p.tool === kind)
    : newest.slice(0, 3);
  return (
    <section className="management journal-links">
      <div>
        <h2>
          <Link to="/blog">Blog</Link>
        </h2>
        <p>
          {kind
            ? "Leituras para usar os resultados da calculadora."
            : "Finanças e gestão para quem toca uma pequena empresa."}
        </p>
        <Link className="quiet" to="/blog">
          Ver todos os artigos <ArrowRight />
        </Link>
      </div>
      <ReadingList items={items} />
    </section>
  );
}

function Ledger({ post }: { post: Post }) {
  return (
    <dl className="ledger">
      {post.ledger.map(([item, value]) => (
        <div key={item}>
          <dt>{item}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Blog() {
  const [lead, ...rest] = newest;
  return (
    <div className="journal">
      <Link className="quiet" to="/">
        <ArrowLeft /> Margem Forte
      </Link>
      <h1>Gestão na prática</h1>
      <p>
        O blog da Margem Forte para quem cuida das contas de um pequeno negócio.
      </p>
      <section className="journal-feature">
        <div>
          <small>{editionDate(lead)}</small>
          <h2>
            <Link to={lead.path}>{lead.title}</Link>
          </h2>
          <p>{lead.description}</p>
          <Link className="quiet" to={lead.path}>
            Ler o artigo <ArrowRight />
          </Link>
        </div>
        <Ledger post={lead} />
      </section>
      <section className="management">
        <div>
          <h2>Série semanal</h2>
          <p>
            Comece pela dúvida que você tem hoje ou acompanhe a série desde a
            primeira semana.
          </p>
          <Link className="quiet" to={posts[0].path}>
            Começar pelo primeiro artigo <ArrowRight />
          </Link>
        </div>
        <ReadingList items={rest} full />
      </section>
    </div>
  );
}

export function Article({ post }: { post: Post }) {
  const tool = tools.find((t) => t.kind === post.tool);
  const next = posts[post.number];
  return (
    <div className="journal">
      <Link className="quiet" to="/blog">
        <ArrowLeft /> Blog · Gestão na prática
      </Link>
      <article>
        <h1>{post.title}</h1>
        <p className="byline">
          Por <a href="https://a1lab.com.br/">A1 Lab</a> · Publicado em{" "}
          <time dateTime={post.published}>{formatDate(post.published)}</time>
          {post.week && " · " + editionDate(post)}
        </p>
        <div className="story">
          <div>
            <p>{post.intro}</p>
            <h2>{post.question}</h2>
            <p>{post.explanation}</p>
            <Ledger post={post} />
            <h2>{post.heading}</h2>
            {post.steps.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {post.tool === "margin" && <MonthlyMargin />}
            <Link
              className="quiet"
              to={
                post.tool === "margin"
                  ? "/"
                  : (tool?.path ?? "/calculadora/preco-de-venda")
              }
            >
              {post.action} <ArrowRight />
            </Link>
            <p className="reference">
              Para consultar
              <br />
              <a href={post.source[1]}>{post.source[0]}</a>
            </p>
          </div>
          <aside>
            <section className="promo panel">
              <Logo />
              <h2>Quer automatizar essa rotina?</h2>
              <p>
                A A1 Lab cria sistemas sob medida para organizar pedidos,
                orçamentos e pagamentos.
              </p>
              <Contact source={post.slug} />
            </section>
            {next && (
              <Link className="next-story" to={next.path}>
                <small>Próximo artigo →</small>
                {next.title}
              </Link>
            )}
          </aside>
        </div>
      </article>
      <section className="management">
        <div>
          <h2>Leia também</h2>
          <Link className="quiet" to="/blog">
            Voltar ao blog <ArrowRight />
          </Link>
        </div>
        <ReadingList
          items={post.related
            .map((n) => posts[n - 1])
            .filter((p) => p !== next)}
        />
      </section>
    </div>
  );
}
