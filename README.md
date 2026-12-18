# Margem Forte

Calculadora gratuita da A1 Lab para estimar preços, custos, impostos e margem de lucro por serviço.

Live at: [margemforte.com.br](https://margemforte.com.br)

## Stack

- React + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- Cloudflare Workers (deploy)

## Development

```bash
npm install
npm run dev
```

## Public documentation and crawler access

- [Agent index](public/llms.txt) links to the public pages and the [Portuguese guide](public/llms-full.txt). Update both when inputs, tax assumptions or examples change.
- [Crawler rules](public/robots.txt) allow all user agents. The [sitemap](public/sitemap.xml) lists the calculator and FAQ. Keep local history out of the sitemap.
- `npm run build` renders the React routes into static HTML using [the build script](scripts/prerender.mjs). [Page metadata](src/components/PageMetadata.tsx) provides canonical URLs and JSON-LD. When adding routes, update both files and include public pages in the sitemap.
- Check the output in `dist/` or with `npx wrangler dev --local` after building. With JavaScript disabled, the homepage must show the example and management guide, and `/faq` must show the tax explanations. Unrecognized paths should return HTTP 404. Interactive calculations and local history require JavaScript.
- After a deployment, check the public URLs again. Cloudflare rules can affect crawler access independently of the files in this repository.

## Deploy

Automatic via GitHub Actions on every push to `main`. Deploys to Cloudflare Workers using Wrangler.

Required GitHub Secrets:

- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_API_TOKEN`
