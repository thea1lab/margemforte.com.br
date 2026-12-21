import { Article, Blog } from "./pages/Blog";
import { posts } from "./lib/blog";
import { Routes, Route, useLocation } from "react-router-dom";
import { PageMetadata } from "./components/PageMetadata";
import { Toaster } from "sonner";
import { useEffect } from "react";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import ToolPage from "./pages/ToolPage";
import { tools } from "./lib/tools";
import Price from "./pages/Price";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import FAQ from "./pages/FAQ";
import Historico from "./pages/Historico";

export default function App() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const target = document.getElementById(hash.slice(1));
    if (target) {
      if (target instanceof HTMLDetailsElement) target.open = true;
      target.scrollIntoView();
    } else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return (
    <>
      <PageMetadata />
      <Header />
      <main className="wrap">
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/calculadora/preco-de-venda" element={<Price />} />
          {tools.map((tool) => (
            <Route
              key={tool.path}
              path={tool.path}
              element={<ToolPage key={tool.path} tool={tool} />}
            />
          ))}
          <Route path="/blog" element={<Blog />} />
          {posts.map((post) => (
            <Route
              key={post.path}
              path={post.path}
              element={<Article post={post} />}
            />
          ))}
          <Route path="/faq" element={<FAQ />} />
          <Route path="/historico" element={<Historico />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Toaster position="bottom-center" />
    </>
  );
}
