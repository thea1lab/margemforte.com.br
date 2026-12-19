import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";

const server = await createServer({
  mode: "production",
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: "custom",
  ssr: { noExternal: ["react-helmet-async"] },
});
try {
  const { render } = await server.ssrLoadModule("/src/prerender.tsx");
  const { tools } = await server.ssrLoadModule("/src/lib/tools.ts");
  await mkdir("dist/calculadora", { recursive: true });
  const { posts } = await server.ssrLoadModule("/src/lib/blog.ts");
  await mkdir("dist/blog", { recursive: true });
  const template = await readFile("dist/index.html", "utf8");
  for (const [route, file] of Object.entries({
    "/": "index",
    ...Object.fromEntries(tools.map(({ path }) => [path, path.slice(1)])),
    "/blog": "blog",
    ...Object.fromEntries(posts.map(({ path }) => [path, path.slice(1)])),
    "/faq": "faq",
    "/historico": "historico",
    "/404": "404",
  })) {
    const { html, head } = render(route);
    const output = template
      .replace("</head>", () => head + "\n</head>")
      .replace(
        '<div id="root"></div>',
        () => '<div id="root">' + html + "</div>"
      );
    if (!output.includes("<h1") || !output.includes("<title"))
      throw new Error("Could not prerender " + route);
    await writeFile("dist/" + file + ".html", output);
  }
} finally {
  await server.close();
}
