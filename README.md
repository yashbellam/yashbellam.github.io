# yashbellam.github.io

Personal portfolio site for Yaswanth Bellam, built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Develop

```
npm install
npm run dev
```

Site is served at <http://localhost:4321>.

## Build

```
npm run build
```

Static output goes to `dist/`.

## Deploy

Pushes to `master` trigger the workflow in [.github/workflows/deploy.yml](.github/workflows/deploy.yml), which builds the site and publishes it to GitHub Pages.

## Layout

- `src/pages/index.astro` &mdash; composes the homepage
- `src/components/` &mdash; section components (Header, Hero, Projects, Skills, Footer) with co-located styles
- `src/layouts/Layout.astro` &mdash; base HTML shell with SEO meta
- `src/data/` &mdash; typed project and skill data
- `src/assets/` &mdash; images imported and processed by Astro
- `src/styles/global.css` &mdash; design tokens, reset, and shared utility classes
- `public/` &mdash; files served as-is at the site root (favicon, resume, robots)
