# Rohit Rawal — Angular Portfolio

A responsive personal portfolio and technical blog built with Angular 21.

## Features

- Portfolio homepage with About, Expertise, Projects and Experience sections
- Responsive navigation with working mobile menu and section links
- Technical blog listing and individual article routes
- Responsive layouts, page metadata and custom favicon
- Static article content rendered through Angular's sanitized HTML binding

## Requirements

- Node.js 20.19.0 or newer
- npm

## Run locally

```bash
npm install
npm start
```

Open the local URL printed by Angular CLI.

## Build and test

```bash
npm run build
npm test
```

The production site is generated in `dist/rohit-rawal-portfolio-angular/`.

## Content

Update portfolio copy and article content in `src/app/site-content.ts`. Blog routes use `/blog` for the index and `/blog/:slug` for individual articles.
