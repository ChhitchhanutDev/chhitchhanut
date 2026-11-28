# Chhitchhanut Nang — Developer Portfolio

React (Vite) + Tailwind CSS v4 portfolio with a cozy pastel pixel-art look.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint     # ESLint (incl. React hooks rules)
```

## Edit your content
Everything lives in `src/data/*.json`, so you shouldn't need to touch any components:

| File | What it controls |
| --- | --- |
| `profile.json` | Name, title, bio, languages, interests, quick stats, socials (`"showInContact": false` hides one from the Contact grid), email, phone, avatar/photo & CV filenames |
| `skills.json` | Soft skills + technical skill categories |
| `experience.json` | `work` and `education` timeline entries. Give each a `start` and (optional) `end` as `"YYYY"`, `"YYYY-MM"` or `"YYYY-MM-DD"`; the period label, "Ongoing" badge, "Currently" card and sort order are all derived from these. Omit `end` for "Present". |
| `projects.json` | Projects: category (drives filters), role, timeline, tags, repo/live links, `image`, `spotlight: true` for the featured one, `"liveType": "figma"` for design links (default is a website) |
| `credentials.json` | `certificates` (with optional PDF `file`, `preview` image, verify `url`) and `achievements` |

Images live in `src/assets/` and are referenced by path from the JSON:

- `profile.json` → `avatar` (pixel character), `photo` (real photo in the Player 1 card), `cvFile` (resume PDF)
- `projects.json` → `image`, e.g. `"projects/mr-fixer.jpg"`. Add `"imageFrame": "phone"` for mobile screenshots.

Unknown icon names or missing asset paths log a warning in the dev console.

Everything in `src/assets/` is bundled, so keep large originals in `originals/` (not bundled). Keep screenshots around 1400px wide as JPG (macOS: `sips -s format jpeg -s formatOptions 82 -Z 1400 in.png --out out.jpg`).

## Structure
```
src/
├── assets/        avatar, resume, pixel icon sprites (pixelIcons.js)
├── data/          JSON content
├── config/        sections.js: section order, anchor ids, nav labels (stage numbers follow this order)
├── components/    shared UI: PixelCard, PixelButton, PixelBadge, PixelIcon, PixelModal, PixelScene, SectionHeading, SmartLink, BrandIcon
├── features/      one folder per page section: navbar, hero, about, experience, projects, credentials, contact, footer
├── hooks/         useActiveSection, useDialog, useTypewriter
└── lib/           color class maps, date helpers, asset URL resolver, brand icons
```

Add a section: create `features/<name>/`, add it to `config/sections.js`, and map its id to the component in `App.jsx`.
Links: use `SmartLink` (or `PixelButton href=…`); it handles new-tab behaviour and the screen-reader hint.

Design tokens (palette, fonts, pixel shadows) are in `src/index.css` under `@theme`. That is the only place theme colors are defined; JS refers to them as `var(--color-*)`.
Add a new pixel icon by drawing a character grid in `src/assets/pixelIcons.js`.
