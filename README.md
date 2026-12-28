# Jemish Khunt's portfolio

React and TypeScript portfolio with pre-rendered HTML for the home page and all 19 projects (7 featured and 12 additional). [Live site](https://jemish-khunt.netlify.app/)

## Structure

- `src/pages/Index.tsx`: home page sections in order (Hero, About me with 4 focus areas, Featured and More projects, Technical skills, Experience, Education, Coding profiles).
- `src/components/SiteChrome.tsx`: header (monogram, section nav, LinkedIn, GitHub) and footer.
- `src/components/ProjectCards.tsx`, `src/components/ProjectDetails.tsx`, `src/pages/ProjectPage.tsx`: project cards, detail dialogs, and standalone `/projects/<slug>/` pages.
- `src/data/`: `projectsData.ts`, `profileData.ts`, `experienceData.ts`, `educationData.ts`, and `skillsData.ts`.
- `public/project-media/<slug>/`: `1024×500` feature graphic (`cover.webp`) for featured cards and two `9:16` Play Store screenshots for dialogs and project pages.
- `scripts/prerender.mjs` and `src/entry-server.tsx`: pre-renders 20 indexable pages, `sitemap.xml`, `robots.txt`, and `404.html`.

## Projects

Featured (7): Polishly, Elite.Paper, PDF Scanner, Agri Price, Bhagavad Gita, 2048, Tidy Paws.

More projects (12): ReelMeter, Android-Launcher, Fitness91, Stocky, Travenor, CricketScore, Trello, HelpDesk, Mausam, BuzzTalk, ChatAI, Brighter.

Project data lives in `src/data/projectsData.ts`. Each entry uses:

- `slug`: unique, stable URL slug for `/projects/<slug>/`
- `summary`: plain-English one-liner (max 20 words) shown on cards
- `description` and `techStack`: full details shown in dialogs and standalone pages
- `coverAlt` and `gallery`: optional image alt text and screenshots for featured apps

With JavaScript enabled, clicking a card opens its details in a dialog. Modified clicks, direct URLs, and crawlers load the static project page.

## Development

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The production build writes static pages, `robots.txt`, `sitemap.xml`, and a 404 page to `dist`. Netlify serves those files directly. Canonical URLs default to `https://jemish-khunt.netlify.app`. Set `SITE_URL` in Netlify if the site moves to a custom domain. Branch deploys and deploy previews send `noindex` headers.

## Indexing after deploy

In Google Search Console, verify a URL-prefix property for the production origin. Submit `/sitemap.xml`, then inspect the home page and a project page with URL Inspection to verify Google reads the rendered content and canonical URL.
