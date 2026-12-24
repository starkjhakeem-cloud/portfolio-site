# Jhakeem Moultrie — Software Engineering Portfolio

A responsive portfolio built with Next.js App Router, React 19, TypeScript, and Tailwind CSS 4. The site introduces my work, technical skills, education, military background, and contact information.

## Run locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Fonts and project images are bundled locally; no API keys, database, or external requests are needed to render the site.

## Validate

```bash
npm test
npm run lint
npx tsc --noEmit
npm run build
```

For production locally, run `npm run start` after building. With the server running, `npm run check:site` validates local routes, metadata, assets, and the résumé. Set `PORTFOLIO_BASE_URL` to check a different local port. Tests use the existing TypeScript compiler and Node’s built-in test runner; no test library is installed.

## Structure

- `app/page.tsx`: server-rendered page composition and static sections.
- `app/components/`: reusable navigation, SVG icons, particle illustration and interactive samples, project showcase, and email-copy control.
- `app/data/portfolio.ts`: profile links, project content, and grouped skills.
- `app/globals.css`: design tokens, layouts, responsive rules, reduced-motion and print styles.
- `app/fonts/`: local Latin variable fonts and their SIL Open Font Licenses.
- `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`: metadata and crawler configuration.
- `public/projects/`: project screenshots and original procedural images. No private app screenshots are included.
- `public/Jhakeem_Moultrie_Software_Engineer_Resume.pdf`: the current one-page résumé.
- `docs/portfolio-refresh.md`: implementation decisions, source provenance, and validation record.

## Updating content

Edit `app/data/portfolio.ts` to update profile links, technical skills, project descriptions, or repository URLs. The proprietary project type forbids repository, demo, and screenshot properties; keep HELIOS ONE content limited to approved public-facing summaries. Only add a `demo` URL after opening it and verifying it runs the intended project. Check new technical claims against the actual project source.

The showcase opens with HELIOS ONE and ORIS. Their walkthroughs use fictional examples and local UI state. All six projects have architecture diagrams. Edit the journal in 'app/data/journal.ts' and the browser résumé in 'app/resume/page.tsx'. Keep private project source, user data, and screenshots off the site.

Replace the résumé PDF at the same public path to update the download. The website copy omits the removed project entry; the original Desktop résumé is preserved. Update `profile.siteUrl` if the portfolio's production domain changes, and regenerate `public/social-preview.png` if its branding changes.

## Interaction and accessibility

Project filters use pressed states and announce result counts. Each project has a static case study at `/work/[id]` with its own metadata and high-level architecture diagram. A single result fills the available grid width. Engineering notes use native keyboard-accessible disclosures. The mobile menu uses an opaque native modal dialog with inert background content, keyboard focus containment, Escape dismissal, destination focus, scroll locking, and cleanup when the viewport reaches desktop width. Desktop navigation begins at 901px. Section tracking clears the previous active marker when returning to the hero. Email copy reports success only after the Clipboard API resolves and provides guidance on failure. Core page content is server-rendered; a section-navigation fallback appears when JavaScript is disabled. Animation respects reduced-motion preferences.

Production uses Vercel Web Analytics to count page views on known routes. The site filters query strings and fragments, skips GPC and DNT visits, and sends no custom events. Contact links use email, GitHub, and LinkedIn. No submission is sent through this site.

The production branch is `main`. Publishing or merging to `main` requires separate approval.

The application-wide refinement findings, source evidence, responsive checks, and remaining release considerations are recorded in [the refinement review](docs/portfolio-refinement-review.md).

The flagship integration and privacy-focused verification are recorded in [the HELIOS ONE portfolio review](docs/helios-portfolio-review.md).
