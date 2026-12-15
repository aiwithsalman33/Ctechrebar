# CTech Rebar website

Next.js, Three.js, GSAP and Lenis.

    npm install
    npm run dev     # http://localhost:3000
    npm run build && npm start

| File | What it controls |
|---|---|
| `lib/content.ts` | Contact details, headline numbers, home page story |
| `lib/projects.ts` | Every project: facts, text and picture. Add one here and its page appears |
| `lib/services.ts` | Service pages and FAQ |
| `lib/bbs.ts` | Sample beam, bending schedule and cutting plan maths |
| `public/photos/` | Client pictures. `film/` holds the X-ray version of each, same file name |
| `components/Photo.tsx` | Scan on hover and cursor lens |
| `components/Page.tsx`, `app/pages.css` | Page transition and all inner page styles |
| `lib/timeline.ts`, `lib/three/` | Home page 3D story and the 3D joint |
