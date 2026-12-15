# Abdelaziz Khadra · Portfolio

Bilingual (Arabic / English, RTL / LTR) personal portfolio. Next.js 15 (static export) + TypeScript + Tailwind CSS. Dark mode by default, light mode toggle.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000/ar/
npm run build      # static site in ./out
```

## Update the content (no design changes needed)

| What | File |
| --- | --- |
| Name, bio, links, skills, education, courses, certificates, AI usage | `src/content/profile.ts` |
| Projects (add one = add one object) | `src/content/projects.ts` |
| Case studies | `src/content/case-studies.ts` |
| Interface words (buttons, labels) | `src/lib/i18n.ts` |
| CV PDF | replace `public/Abdelaziz-Khadra-CV.pdf` |
| Images | `public/images/<project>/` (WebP, about 540px wide) |
| "Last updated" date in the footer | `LAST_UPDATED` in `src/lib/i18n.ts` |

Rules kept by the content files: never mark a prototype as completed; leave `status` empty until it is confirmed (no badge shows); an empty list hides its block.

## Contact form

Without a Formspree id the form opens the visitor's email app with the message ready. To receive messages directly: create a free form at formspree.io and put its id in `formspreeId` in `src/content/profile.ts`.

## Colours and fonts

`src/app/tokens.css` is generated from the brand system's `tokens.json` (dark and light themes). Fonts: Tajawal (Arabic), IBM Plex Sans (English), JetBrains Mono (code), self-hosted at build time by `next/font`.

## Deploy on Vercel (free)

1. Push this folder to a GitHub repository.
2. On vercel.com: Add New → Project → import the repository. Framework: Next.js. No settings to change.
3. Optional: set the environment variable `NEXT_PUBLIC_SITE_URL` to your final address (for example `https://abdelazizkhadra.dev`) so the sitemap and share previews use it, then redeploy.
4. Submit `https://<your-domain>/sitemap.xml` in Google Search Console.
