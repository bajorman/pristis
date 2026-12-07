# pristis

Source of the PristisManagement website (www.pristismanagement.com).

A one-page site in English. The first commit holds a copy of the earlier
Google Sites version; later layouts replaced it.

## Commands

```bash
npm install
npm run dev     # http://localhost:3001
npm run build   # static export to out/
npm run start   # serve out/ on http://localhost:3001
npm run lint
```

## Structure

- `app/site.ts` – contact e-mail, LinkedIn link, analytics and paths
- `app/content/en.ts` and `app/content/pl.ts` – the text of every section
  (hero, services, own AI projects, approach, about, steps, FAQ, contact)
  in English and Polish; career facts follow the master CV
- `app/components/HomePage.tsx` – the page layout, section by section; menu
  entries jump to the sections' `id`s. The services section shows the three
  main offers, each opened by a client's question, and folds every other
  service under "All services" in two groups (AI, technology leadership)
- `app/components/ReviewPage.tsx` – the AI system review page (`/ai-review/`,
  `/pl/przeglad-ai/`, copy in `review` in the content files): one offer, a
  sample report page with measured results from my own project, and a
  contact block whose e-mail already has the subject and three questions
- `app/components/ClickTracker.tsx` – sends `data-track` click events to
  Umami without holding the click; Umami's own `data-umami-event` would delay
  a link until the analytics request finishes
- `app/components/SiteHeader.tsx` – sticky top bar; the mobile menu is an
  overlay that closes after a link is chosen or on Escape
- `app/components/Logo.tsx` – ship mark (Latin *pristis*: a fast-sailing
  warship; sleek hull with a ram, forward-leaning sail, wake) and wordmark;
  the same mark
  is `public/images/icon.svg` (favicon)
- `app/components/Icon.tsx` – outline icons
- `app/globals.css` – colour tokens (paper, navy, copper) and fonts
  (Fraunces for headings, Manrope for text, self-hosted by next/font)
- `public/images/` – portraits resized from the originals in
  `C:\HAI\PristisManagement\zdjecia` and the 1200x630 link previews
  (`og.jpg`, `og-pl.jpg`, `og-ai-review.jpg`, `og-przeglad-ai.jpg`), made from
  `og/card.html`

The site is built as a static export (`output: "export"` in `next.config.ts`),
so `out/` can be hosted on any static host.

## Publishing

Every push to `main` runs `.github/workflows/deploy.yml`, which lints, builds
and deploys `out/` to GitHub Pages.

While the site lives at https://bajorman.github.io/pristis/ the repository
variable `PAGES_BASE_PATH` is `/pristis`, so links and images get that prefix.
Once `www.pristismanagement.com` points at GitHub Pages, delete the variable
(`gh variable delete PAGES_BASE_PATH`) and set the custom domain in the
repository's Pages settings.
