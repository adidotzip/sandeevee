# sandeevee · Astro portfolio

A soft-color, responsive artist portfolio for sandeevee built with Astro. It features a pastel editorial landing page, the bundled Allo typeface, artist assets, a featured artwork/GIF bento gallery, Kubai Icons, a YouTube video carousel with inline embeds, and a subtle animated dither accent.

## Development

- `npm install`
- `npm run dev`
- `npm run build`
- `npm run preview`

## Content

Edit `src/data/site.ts` to update the artist bio, social links, gallery artwork and captions. Asset files are copied into `public/assets/` for Astro's static output. Replace social placeholder links with the artist's actual profiles. YouTube videos load from the `@sandvee` feed through RSS2JSON; fallback cards link to the channel if the feed is unavailable.

## Deploy

Astro's default static build outputs to `dist/`. Suitable for Vercel or GitHub Pages.

## Icons

Kubai Icons web component: https://icons.kubai.design/docs/guides/no-build/
