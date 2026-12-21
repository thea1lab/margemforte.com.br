import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { posts } from "./blog";
import { tools } from "./tools";

describe("Gestão na prática", () => {
  it("uses distinct URLs and titles and consecutive weekly editions", () => {
    for (const key of ["path", "title", "description"] as const)
      expect(new Set(posts.map((p) => p[key])).size).toBe(posts.length);
    for (const post of posts)
      expect(Date.parse(post.published)).toBeGreaterThan(0);
    const weekly = posts.filter((post) => post.week);
    for (const [i, post] of weekly.entries()) {
      if (i)
        expect(Date.parse(post.week) - Date.parse(weekly[i - 1].week)).toBe(
          7 * 86400000
        );
      expect(Date.parse(post.published)).toBeGreaterThanOrEqual(
        Date.parse(post.week)
      );
    }
  });
  it.each(posts)(
    "links $slug to published readings and a calculator",
    (post) => {
      expect(["main", "margin", ...tools.map((t) => t.kind)]).toContain(
        post.tool
      );
      for (const id of post.related) {
        expect(posts[id - 1]).toBeDefined();
        expect(id).not.toBe(post.number);
      }
    }
  );
  it("covers every dedicated calculator", () => {
    for (const tool of tools)
      expect(posts.some((p) => p.tool === tool.kind)).toBe(true);
  });
  it("includes every blog page in the sitemap and both agent guides, with a sharing image", () => {
    const files = ["sitemap.xml", "llms.txt", "llms-full.txt"].map((f) =>
      readFileSync("public/" + f, "utf8")
    );
    for (const { path, slug } of [...posts, { path: "/blog", slug: "blog" }]) {
      expect(existsSync("public/social/" + slug + ".png")).toBe(true);
      for (const file of files)
        expect(file).toContain(
          "https://margemforte.com.br" +
            path +
            (file === files[0] ? "</loc>" : ")")
        );
    }
  });
});
