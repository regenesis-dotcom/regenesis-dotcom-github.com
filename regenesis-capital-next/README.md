# Regenesis Capital — new website

Next.js 16 (App Router, Turbopack, Cache Components) + Tailwind CSS v4 + shadcn/ui (`base-nova` style, Base UI primitives).

Institutional templates and art direction. All copy and figures are placeholders except Regenesis Ventures and its longevity mandate.

## Commands

```bash
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Routes

| Route | Template |
| --- | --- |
| `/` | Hero, key figures, org chart, capital stack, platforms, insights, CTA |
| `/firm` | Principles, leadership, key figures |
| `/structure` | Org chart, capital stack, holding-level responsibilities |
| `/platforms`, `/platforms/[slug]` | Platform index; fact-sheet detail page |
| `/insights`, `/insights/[slug]` | Featured + index; article page |
| `/contact`, `/legal` | Enquiries by audience; legal notices |
| `/art-direction` | Living style guide (noindex) |

## Layout

```
src/
├── app/                  routes above; layout.tsx = root shell, fonts, metadata
│   ├── globals.css       art direction tokens (palette, seniority ramp, motion)
│   └── fonts/            Suisse Intl Light, from the current landing page
├── content/              placeholder copy and figures — edit here, not in templates
├── config/site.ts        name, tagline, nav, legal links
├── components/
│   ├── ui/               shadcn primitives — managed by the CLI, don't hand-edit
│   ├── brand/            marker, eyebrow, wordmark, plate, construction mark
│   ├── layout/           container, header, nav, mobile nav, footer, page header
│   └── sections/         section, hero, key figures, org chart, capital stack, grids, CTA
└── lib/utils.ts          `cn` class merger
```

## Art direction

Ink `#f4f4f2` on black, one emerald accent (`#10b981`), 1px hairline rules, Suisse Intl Light for display and Geist for body. The capital stack uses a validated single-hue seniority ramp (`--chart-1..4`). See `/art-direction` for the full system.

Add a shadcn component with `npx shadcn@latest add <name>`. Base UI composes via the `render` prop (not `asChild`); pass `nativeButton={false}` when rendering a button-like part as a link.

Next.js 16 differs from older versions — see `AGENTS.md` and `node_modules/next/dist/docs/` before changing framework-level code.
