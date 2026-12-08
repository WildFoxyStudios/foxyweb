# WildFoxy Studios

Source code of [wildfoxy.dev](https://wildfoxy.dev): the studio site and personal portfolio of Javier Echevarria, Android and web developer.

The site presents the apps I publish on Google Play, the ones still in development, my web projects and my CV.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack) and React 19
- TypeScript
- Tailwind CSS 4
- [Bun](https://bun.sh) as package manager and runtime
- Deployed on [Vercel](https://vercel.com)

## Features

- **Live app catalogue.** `/api/apps` reads the package ids in `data/apps-list.json` and fetches ratings, installs and screenshots from Google Play with `google-play-scraper`. When Google Play does not answer, the page falls back to local data.
- **App pages.** `/apps/[id]` shows details, screenshots and features for each published app.
- **Apps in development.** Beta builds with APK, Windows and web links. The installers are hosted on [GitHub Releases](https://github.com/WildFoxyStudios/foxyweb/releases/tag/downloads), not in the repository.
- **Portfolio and CV.** `/cv` with experience, skills and a downloadable PDF.
- **Six languages.** English, Spanish, French, German, Italian and Portuguese. The language is chosen from the browser, a cookie or `?lang=`.
- **SEO.** Metadata, Open Graph, JSON-LD, sitemap and robots, plus `llms.txt`.
- **Subtle motion.** An intro animation on the first visit of a session, pointer light on cards and reduced motion support.
- **Legal pages.** Privacy policy and terms, plus the privacy policies linked from the Play Store listings.

## Project structure

```
app/          Routes: home, /apps/[id], /cv, /privacy, /terms, /api/apps, sitemap, robots
components/   Page sections (Hero, Apps, Features, About, Contact...) and effects
lib/          i18n, SEO helpers, portfolio data, copy for each section
data/         Google Play package ids shown in the catalogue
public/       Images, CV, privacy policies, app-ads.txt and the Dr. Abuse web build
proxy.ts      Applies the ?lang= parameter and stores the chosen language
```

## Getting started

```bash
bun install
bun run dev      # http://localhost:3000
```

Other scripts:

```bash
bun run build    # production build
bun run start    # serve the production build
bun run lint     # type check
```

### Environment

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://wildfoxy.dev` | Base URL for canonical links, sitemap and Open Graph |

No other configuration is needed.

## Adding an app

- **Published on Google Play:** add its package id to `data/apps-list.json`.
- **In development:** add it to `lib/direct-downloads.ts` and upload the installer to the `downloads` release.

## Deployment

Every push to `main` deploys to production on Vercel.

## Contact

- Website: [wildfoxy.dev](https://wildfoxy.dev)
- LinkedIn: [Javier Echevarria](https://www.linkedin.com/in/javier-echevarria-57690639b)
- Google Play: [WildFoxy Studios](https://play.google.com/store/apps/dev?id=7871941826580712309)

© 2020–present WildFoxy Studios. All rights reserved.
