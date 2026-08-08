# javib51.github.io

Personal portfolio site for [Javier Benitez](https://javib51.github.io/), built with Vite, React, TypeScript, Tailwind CSS, and shadcn/ui components.

## Local development

Install dependencies:

```bash
pnpm install
```

Start the dev server:

```bash
pnpm dev
```

Build the production site:

```bash
pnpm build
```

Preview the production build locally:

```bash
pnpm preview
```

Run linting:

```bash
pnpm lint
```

## Project structure

- `src/lib/content.ts` - portfolio copy, links, skills, experience, education, and languages.
- `src/components/` - page sections and reusable UI.
- `src/pages/Index.tsx` - main page composition.
- `public/images/` - static image assets served by Vite.
- `.github/workflows/pages.yml` - GitHub Pages deployment workflow.

## Editing content

Most portfolio updates should happen in `src/lib/content.ts`. The page is intentionally data-driven so the sections can be adjusted without hunting through component markup.

For image updates, place files under `public/images/` and reference them with absolute public paths, for example:

```ts
photo: "/images/javier-profile.jpg"
```

## Deployment

The site deploys to GitHub Pages from the Vite `dist` output using GitHub Actions.

The workflow:

1. Installs pnpm and Node.js.
2. Installs dependencies with `pnpm install --frozen-lockfile`.
3. Builds the site with `pnpm build`.
4. Uploads `dist` as a Pages artifact.
5. Deploys the artifact with `actions/deploy-pages`.

In the repository settings, GitHub Pages must use:

```text
Settings -> Pages -> Build and deployment -> Source -> GitHub Actions
```

If Pages is set to deploy from the `main` branch root instead, GitHub will serve the source `index.html`, which references `/src/main.tsx`. That causes browsers to reject the module because GitHub Pages serves `.tsx` files as `application/octet-stream`.

## Notes

- `public/.nojekyll` is included so GitHub Pages does not run Jekyll processing on the built output.
- The generated shadcn/ui files currently emit React Fast Refresh lint warnings, but there are no lint errors.
