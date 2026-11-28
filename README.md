# Chhitchhanut Nang — Developer Portfolio

My personal portfolio website. I'm a Software Developer and second-year Web Programming student at Passerelles Numériques Cambodia (PNC). This site shows my experience, the projects I've built, my skills and certificates.

The design blends a retro-OS look with soft pastel neubrutalism: a cream graph-paper background, olive title bars with terminal-style file paths (`C:\PORTFOLIO\home`), folder-yellow highlights, 1.5px charcoal borders and hard offset shadows, set in DM Sans and JetBrains Mono. Sections are numbered like stages, and buttons press down into their shadows.

## What's on the site

- **Home**: intro with a typing animation, my profile, what I'm currently working on (with a live progress bar), quick stats and social links
- **About**: bio, soft skills, languages, interests, and technical skills grouped by category
- **Experience**: a timeline of my work and education, most recent first
- **Projects**: team and individual projects with screenshots, filters by category, and a details popup showing my role and contribution
- **Certificates**: courses I've completed and achievements, with the original certificates attached
- **Contact**: email, phone/Telegram, GitHub and LinkedIn

## Built with

- **React 19** + **Vite**
- **Tailwind CSS v4**
- **Simple Icons** for technology logos
- Custom pixel-art icons drawn as SVG in code (no image files)
- **ESLint** with React Hooks rules

## Features

- Fully responsive, from phones to wide desktop screens
- Accessible: keyboard navigation, skip link, focus handling in popups and the mobile menu, screen-reader labels, and support for reduced-motion settings
- All content lives in JSON files, separate from the components
- Dates are calculated automatically, so "Ongoing" labels and progress bars stay accurate over time
- Downloadable CV

## Project structure

```
src/
├── assets/        images, CV, certificates, pixel icon sprites
├── data/          site content (profile, skills, experience, projects, credentials)
├── config/        section order and navigation
├── components/    reusable UI (buttons, cards, badges, title bar, modal, icons)
├── features/      one folder per page section
├── hooks/         custom React hooks
└── lib/           helpers for colors, dates, assets and brand icons
```

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint     # check code with ESLint
```

## Updating content

All text and links are in `src/data/`:

| File | Contents |
| --- | --- |
| `profile.json` | Name, title, bio, languages, interests, stats, contact details, socials, avatar, photo and CV |
| `skills.json` | Soft skills and technical skill categories |
| `experience.json` | Work and education entries, with `start` / `end` dates (`end` left out means "Present") |
| `projects.json` | Projects with role, tags, links, screenshot, and `spotlight: true` for the featured one |
| `credentials.json` | Certificates and achievements |

Images and PDFs go in `src/assets/` and are referenced by path from the JSON (for example `"projects/mr-fixer.jpg"`). The theme colors and fonts are in `src/index.css`.

## Contact

- Email: chhanuth21@gmail.com
- GitHub: [Chhitchhanut](https://github.com/Chhitchhanut)
- LinkedIn: [chhitchhanut-nang](https://www.linkedin.com/in/chhitchhanut-nang)
