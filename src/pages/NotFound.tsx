import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <section className="page">
      <h1>Página não encontrada</h1>
      <Link className="btn green" to="/">
        Voltar para a calculadora
      </Link>
    </section>
  );
}
