# Leona

A SvelteKit editorial portfolio template. The public demo uses a fictional studio and geometric landscapes drawn by a local SVG endpoint. All demo pages work from a fresh clone.

## Run locally

Use Node.js 24 or newer with npm. From the repository root:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To verify the production version, run `npm run build` and then `npm run preview`. The build checks the active Journal catalog before prerendering the site.

## Personalize the template

- **Identity and hero.** Edit the name, subtitle, hero source, and alt text in `src/lib/site.js`. Update the initial and accessible home label in `src/routes/+layout.svelte`. Replace the single pen path in `src/lib/Signature.svelte` for a different opening mark. Its reveal timing lives in `src/lib/Opening.svelte`.
- **Home.** Edit the quotation, story title, illustration, and caption in `src/lib/Story.svelte`. The background is a CSS texture. Reduced-motion visitors see static text.
- **Photos.** Edit the ordered columns in `src/routes/photos/+page.svelte`. The demo uses artwork IDs from `src/lib/art.js`. The wall has pause and resume controls.
- **Journal.** Edit the titles and artwork IDs in `src/lib/demo.js`. The first item is the cover. Each collection has a stable URL under `/journal/`, and the small-gallery layout adapts on phones. Open a tile for the full-size viewer. Use the arrow keys to change images and Escape to close.
- **Demo art.** Palettes and image sizes live in `src/lib/art.js`. The SVG drawing recipe lives in `src/routes/art/[id]/+server.js`.

## Import your own Journal photos locally

1. Create a folder such as `private-photos/first-study/` in the repository root. Use lowercase letters, digits and hyphens for collection names.
2. Add JPG, PNG, WebP or AVIF images. A descriptive filename supplies the initial alt text. Files are sorted by filename, so the first one becomes the cover.
3. Run `npm run photos:sync`, then run the development server. The local catalog replaces the demo Journal. Rerun the sync after adding, removing, or changing originals.

Originals, generated WebPs in `static/private/`, and the generated catalog in `src/lib/generated/` are ignored by Git. To return to the demo, move those local folders outside the checkout and rebuild. Build output can include locally imported photos; deploy the public demo from a clean checkout.

## Deploy to Vercel

Import this repository in Vercel with its root as the project directory. Select SvelteKit, use Node.js 24, install with `npm ci`, and build with `npm run build`. The Vercel adapter produces the deployment output. The demo requires no environment variables, accounts, or photo uploads.

## History

The first fifteen commits reconstruct the template’s development milestones. The first commit contains the README and ignore rules; the runnable project begins with the second.
