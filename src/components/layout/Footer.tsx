import { Link } from "react-router-dom";
import { Logo } from "./Header";
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <a href="https://a1lab.com.br/">
          <Logo />
        </a>
        <span>Margem Forte é uma ferramenta gratuita da A1 Lab.</span>
        <Link to="/blog">Blog</Link>
        <a href="/llms.txt">Guia para agentes</a>
        <Link to="/faq">Perguntas frequentes</Link>
      </div>
    </footer>
  );
}
