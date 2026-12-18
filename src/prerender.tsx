import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server.js";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import App from "./App";

export function render(path: string) {
  const context: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={context}>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </HelmetProvider>
  );
  const { title, meta, link, script } = context.helmet!;
  return {
    html,
    head: [title, meta, link, script].map((tag) => tag.toString()).join("\n"),
  };
}
