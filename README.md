# Davor Bazina — Personal Portfolio

A responsive personal portfolio for Davor Bazina, a full-stack software engineer based in
Croatia. The site presents selected product work, professional experience, working
principles, skills, and public contact links without publishing a résumé or private
personal information.

## Website screenshot

![Portfolio homepage in the light theme](docs/portfolio-preview.png)

## Technology stack

- React
- TypeScript
- Vite
- Cloudflare Workers Static Assets
- Modern CSS with custom properties and cascade layers
- Native browser APIs for theme preference, active navigation, and entry transitions

No component library, state-management library, CSS framework, routing library, or
animation dependency is used.

## Local setup

Requirements:

- Node.js 22.12 or newer
- npm 10 or newer

```bash
npm install
npm run dev
```

The development server prints the local URL after startup.

## Available scripts

| Script                 | Purpose                                               |
| ---------------------- | ----------------------------------------------------- |
| `npm run dev`          | Start the Vite development server                     |
| `npm run build`        | Run TypeScript and produce the optimized static build |
| `npm run deploy`       | Deploy the current `dist/` build with Wrangler        |
| `npm run format`       | Format supported project files with Prettier          |
| `npm run format:check` | Verify that project files are formatted               |
| `npm run lint`         | Run ESLint                                            |
| `npm run typecheck`    | Run strict TypeScript checks without emitting files   |
| `npm run preview`      | Preview the production build locally                  |

## Production build

```bash
npm ci
npm run format:check
npm run lint
npm run typecheck
npm run build
npm run preview
```

Vite writes the deployable site to `dist/`.

## Deployment

The site is configured for Cloudflare Workers Builds using Workers Static Assets. It
remains a static React SPA: there is no Worker entry point, backend, or runtime binding.
Wrangler uploads the Vite output from `dist/`, and unmatched paths fall back to
`index.html` so direct SPA navigation and browser refreshes do not return 404.

To connect the GitHub repository:

1. In Cloudflare, open **Workers & Pages** and choose **Import a repository**.
2. Connect GitHub and select this repository.
3. Set the Worker name to `personal-portfolio`.
4. Set the production branch to `main`.
5. Use `/` as the root directory.
6. Use `npm run build` as the build command.
7. Use `npm run deploy` as the deploy command.

No environment variables or secrets are required. Workers Builds installs dependencies
from `package-lock.json`, builds the site, and deploys it after each push to `main`.

For a manual deployment, authenticate Wrangler and run:

```bash
npm ci
npm run build
npm run deploy
```

To test the production output locally without Cloudflare, run:

```bash
npm run build
npm run preview
```

Before deployment, replace the placeholder canonical origin
`https://davor-bazina.example/` in `index.html` with the assigned `workers.dev` URL or
the final custom domain.

The current asset paths assume the site is hosted at the domain root, which matches a
Workers custom domain or `workers.dev` deployment.

## Project structure

```text
public/
  favicon and application icons
  og-image.png
  site.webmanifest
wrangler.jsonc
scripts/
  prepare-assets.py
src/
  assets/
    brand/
    images/
  components/
  content/
    portfolio.ts
  hooks/
  styles/
    global.css
  App.tsx
  main.tsx
```

Content is stored in `src/content/portfolio.ts`. Components consume that typed data so
dates, technologies, and project descriptions have a single source of truth.

## Theme behavior

- The first visit follows `prefers-color-scheme`.
- An explicit light or dark choice is stored in `localStorage` under
  `davor-bazina-portfolio-theme`.
- A small inline bootstrap in `index.html` applies the theme before React loads to reduce
  incorrect-theme flash.
- Both themes use the same semantic design tokens and provide theme-specific logo
  treatment.

## Accessibility

The site includes:

- Semantic sections and heading hierarchy
- A skip-to-content link
- Keyboard-accessible navigation, mobile menu, and theme control
- Visible focus states
- Active-section navigation state
- Meaningful portrait alternative text
- Decorative treatment for redundant logo images
- Large mobile tap targets
- `prefers-reduced-motion` support
- No hover-only content

## Brand and image assets

- Production light-theme logo: `src/assets/brand/db-logo.png`
- Production dark-theme logo: `src/assets/brand/db-logo-dark.png`
- JPEG portrait fallback: `src/assets/images/davor-bazina-profile-1200.jpg`
- Responsive portrait variants: `src/assets/images/davor-bazina-profile-*.webp` and
  `src/assets/images/davor-bazina-profile-*.avif`

The supplied source files remain outside the public repository. Production variants are
generated without modifying the person’s appearance or redrawing the logo.

### Replacing the portrait or logo

With Pillow installed, run:

```bash
python scripts/prepare-assets.py --logo /path/to/logo.png --portrait /path/to/portrait.jpg
```

Then review the portrait crop in `src/styles/global.css` by adjusting
`.portrait__frame img { object-position: ... }`.

## Updating content

Edit `src/content/portfolio.ts` for:

- Navigation
- Public social links
- Selected projects
- Experience
- Working principles
- Skills

Edit the section components only when the presentation or layout changes.

## Privacy

This repository intentionally excludes:

- Downloadable CV or résumé files
- Phone numbers and street addresses
- Private identifiers
- Internal company screenshots or URLs
- Confidential source code or documentation
- Secrets, tokens, and local environment files

The source CV is used only for private factual verification and must never be copied into
this repository.
