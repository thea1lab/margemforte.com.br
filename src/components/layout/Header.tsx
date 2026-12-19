import { Link, NavLink } from "react-router-dom";
import {
  ArrowUpRight,
  History,
  BookOpen,
  CircleHelp,
  Calculator,
} from "lucide-react";

export function Contact({
  source,
  label = "Falar com a A1 Lab",
}: {
  source: string;
  label?: string;
}) {
  return (
    <a
      className="btn orange"
      target="_blank"
      rel="noopener noreferrer"
      href={`https://a1lab.com.br/?utm_source=margemforte&utm_medium=referral&utm_campaign=calculadora&utm_content=${encodeURIComponent(source)}#contact`}
    >
      {label}
      <ArrowUpRight size={18} />
    </a>
  );
}
export function Logo() {
  return (
    <img width="106" height="25" src="/brand/logo-21-09.svg" alt="A1 Lab" />
  );
}
export function Header() {
  return (
    <header>
      <div className="wrap nav">
        <div className="brand">
          <a href="https://a1lab.com.br/" target="_blank" rel="noreferrer">
            <Logo />
          </a>
          <Link to="/">Margem Forte</Link>
        </div>
        <nav aria-label="Menu principal">
          <NavLink to="/#calculadoras">
            <Calculator />
            Calculadoras
          </NavLink>
          <NavLink to="/historico">
            <History />
            Histórico
          </NavLink>
          <NavLink to="/faq">
            <CircleHelp />
            Dúvidas
          </NavLink>
          <NavLink to="/blog">
            <BookOpen />
            Blog
          </NavLink>
        </nav>
        <Contact source="header" />
      </div>
    </header>
  );
}
