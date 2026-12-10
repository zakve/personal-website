# Personal website

## Stack/Features
> - Astro 7, with React for the project slider
> - Typescript
> - Tailwind
> - Vercel Automatic Deployment

## Content
All content lives in `src/data/`:

| File | Section |
| --- | --- |
| `profile.ts` | name, location, contact links, Goodreads URL |
| `projects.ts` | projects, each with one or more images for the gallery |
| `writing.ts` | papers and articles |
| `teaching.ts` | lectures, meetup talks, workshops |
| `learning.ts` | completed courses, meetups attended |
| `books.ts` | books read |

Entries with `sample: true` are placeholders. They show up in `pnpm dev` with a yellow tag and are left out of the production build, and a section with no real entries is hidden. Replace them with real data and remove the flag to publish.

## Live Demo
https://martin-zaklasnik.vercel.app/

## Instalation
### Clone and install packages

```
git clone https://github.com/zakve/personal-website.git
cd personal-website
pnpm i
pnpm dev
```

Astro 7 needs Node 22.23.4 or newer. `pnpm build` type-checks the project and writes the static site to `dist/`; `pnpm preview` serves that build locally.
