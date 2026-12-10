# My Personal Website

My personal website includes my background, projects, research, essays, and CV. The main site uses React, the essays use Quarto, and the CV uses LaTeX.

## Getting started

```bash
git clone https://github.com/yazanmashal03/my-website.git
cd my-website
npm ci
npm start
```

Open `http://localhost:3000` to preview the React site. To build and preview
the essays as well, use `npm run dev` in place of `npm start`.

## Writing and previewing essays

Run the local writing environment with this command.

```bash
npm run dev
```

This requires [Quarto](https://quarto.org/docs/get-started/) to be installed
(`brew install --cask quarto` on macOS).
Then open `http://localhost:3000/blog` and edit a `.qmd` file under `writing/`.
After the initial build, saving an article rerenders that article and refreshes
the local writing index. Changing shared files, deleting an article, or renaming
an article triggers a full local rebuild.

Documents with `draft: true` appear while `npm run dev` is running. They are
labelled as drafts and excluded from production builds and the RSS feed. Change
the value to `false` when the article is ready to publish.

Create `writing/my-essay.qmd` with the following YAML metadata at the top.

```markdown
---
title: "Essay title"
date: 2026-08-20
description: "A short description shown on the writing page."
category: Mathematics
categories: [Probability, Learning]
draft: true
---

Your essay starts here.
```

The filename becomes its URL, with no configuration changes needed. Articles are
automatically discovered and added to the writing index.
The build generates an ignored `writing/_build/` project to preserve directory URLs.
This example is previewed at
`http://localhost:3000/blog/my-essay/`. Quarto supports labels such as
`{#eq-example}` after display equations and references such as `@eq-example`.
Start new articles with `draft: true`. Leaving out `draft` allows the article
to appear in a production build.

## Updating the CV

The `cv/` directory contains the CV source, local PDF, and LaTeX auxiliary files.
Edit `cv/cv.tex`. It contains the CV content and shared layout
commands, including the Awards section. Escape LaTeX special characters such as
`\&`, `\%`, and `\$` in your text.

Use this command to regenerate the PDF.

```bash
npm run build:cv
```

Open `public/cv.pdf` to review the result. The compiler requires `pdflatex` on
your PATH, provided by MacTeX or TeX Live. Keep both `cv/cv.tex` and
`public/cv.pdf` in version control. The CV is served at `/cv.pdf`.

## Building and deploying

`npm run build` renders the Quarto essays and creates the production site in
`build/`. Run `npm run deploy` to compile the CV, build the site, and publish
it to GitHub Pages. CV compilation errors or overflowing content stop deployment
and leave the last successful PDF intact.
