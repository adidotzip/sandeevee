# agents.txt — Project Instructions for sandeevee Artist Showcase

## Project Overview
Build a clean, modern, responsive portfolio and showcase website for the animation and digital art creator **sandeevee** (YouTube handle `@sandvee`, Discord `sandeevee`), known for animation memes, OC/character art, commissions, YCH animations, and livestreams.
Highlight their visual work, social presence, and recent YouTube videos with a high-contrast, editorial aesthetic and rounded, polished UI.

## Local Asset Directory Structure
Always reference and wire up assets from these exact folders:
- Fonts: `Allo/` — Load and register the custom font(s) located here as the primary/display typeface.
- Favicons: `Favicon/` — Wire up all favicon links (`<link rel="icon">`, apple-touch-icon, etc.) in the document head.
- Logo: `Logo/` — Use for the navbar brand mark, hero accent, and footer.
- Profile Assets: `pfp/` — Use for the artist profile picture/avatar.
  - Banner Subfolder: `pfp/banner/` — Use for the hero backdrop/banner image alongside or layered with the Dither effect.
- Showcase Images: `show/` — Populate the Featured Showcase bento/grid gallery from this folder.
- Animated GIFs: `gif/` — Display animated artwork/clips in the showcase or a dedicated animated gallery section with smooth rounded framing.

## External Assets & References
- Icons: https://icons.kubai.design
  - Use for social platform buttons, navigation links, play overlays, and UI actions.
- Visual Effects: Magic UI Dither Component (https://magicui.design/docs/components/dither)
  - Integrate as a subtle, atmospheric background or hero accent. Keep contrast high so foreground text remains effortlessly legible.
- YouTube Channel: https://www.youtube.com/@sandvee
- Discord Handle: sandeevee

## Recent YouTube Videos (Seed Data)
- Fetch recent youtube data
- Users can view and watch from the embed straight in the site UI should match.
- Show a carousell of 10 videos

## Design & Styling Rules
- Layout: Minimalist, high-contrast, generous whitespace.
- Corners: Consistent rounded geometry across all cards, buttons, and media containers (`rounded-2xl` / `rounded-3xl`).
- Aesthetics: Crisp typography (using fonts from `Allo/`), subtle 1px borders, smooth hover transitions.
- Avoid: Generic boilerplate templates, harsh drop shadows, and purple gradients on white backgrounds.
- Responsiveness: Mobile-first, scaling cleanly across mobile, tablet, and desktop breakpoints.

## Required Sections
1. Hero Section
   - Artist name (`sandeevee`), logo (`Logo/`), profile avatar (`pfp/`), banner (`pfp/banner/`), short tagline/bio placeholder, and primary CTA button.
   - Magic UI Dither effect integrated cleanly into the backdrop.
2. Social Links Bar
   - Rounded pill buttons using Kubai icons linking to all socials (YouTube `@sandvee`, Discord `sandeevee`, Instagram, Spotify, X/Twitter, TikTok, etc.).
3. Featured Showcase
   - Clean bento or responsive grid gallery pulling static artwork from `show/` and animated pieces from `gif/` with rounded framing and subtle hover zoom.
4. Recent YouTube Videos
   - Responsive grid of 16:9 rounded cards populated from the YouTube seed data above, with thumbnail, play button overlay, video title, and publish date (or clean embedded players).
5. Footer
   - Minimal closing bar featuring the logo (`Logo/`), quick social links, and copyright notice.

## Code & Output Conventions
- Write complete, modular, ready-to-paste source files.
- Omit unnecessary inline comments.
- Keep all links, socials, showcase item paths (`show/` and `gif/`), and YouTube video IDs in a single centralized data/config file so they are easy to update.
- Use semantic HTML and ensure accessible contrast ratios and descriptive `alt` text on all media.
