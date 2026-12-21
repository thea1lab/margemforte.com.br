import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { tools } from "./lib/tools";
import App from "./App.tsx";
import "./index.css";

const root = document.getElementById("root")!;
const app = (
  <HelmetProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </HelmetProvider>
);
// Saved simulations and history depend on the current browser's local data.
if (
  root.hasChildNodes() &&
  (tools.some((tool) => tool.path === location.pathname) ||
    /^\/blog(\/|$)/.test(location.pathname) ||
    location.pathname === "/faq" ||
    ((location.pathname === "/" ||
      location.pathname === "/calculadora/preco-de-venda") &&
      !history.state?.usr?.draft &&
      !new URLSearchParams(location.search).has("id") &&
      !history.state?.usr?.blank))
) {
  hydrateRoot(root, app);
} else createRoot(root).render(app);
