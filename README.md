# My Personal Website

This repository contains my personal website, built with **React**. It showcases information about me, my CV, projects, and research work through separate tabs.

---

## Overview

- **About Me**: A brief introduction, background, and interests.  
- **CV**: Highlights my professional and academic qualifications.  
- **Projects**: Displays various projects I’ve worked on, including code links.  
- **Research**: Features my research endeavors (e.g., Bachelor, NLP) along with papers and code.
- **Tutoring**: Showcases the tutoring services I provide for the IB diploma.
- **Sporting**: Displays my most recent runs.

---

## Getting Started

1. **Clone the Repo**  
   ```bash
   git clone https://github.com/yazanmashal03/my-website.git
   cd my-website
   ```

## Writing and previewing essays

Run the local writing environment:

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

Create `writing/my-essay.qmd` with YAML metadata at the top:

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
automatically discovered; do not add them to the Quarto profiles or writing index.
The build generates an ignored `writing/_build/` project to preserve directory URLs.
This example is previewed at
`http://localhost:3000/blog/my-essay/`. Quarto supports labels such as
`{#eq-example}` after display equations and references such as `@eq-example`.
Run `npm run deploy` only when you are ready to publish.
Omitting `draft` also treats an article as published, so start new articles with
`draft: true`. Setting it to `false` includes it in the next deployment.

## Updating the CV

The `cv/` directory contains the CV source, local PDF, and LaTeX auxiliary files.
Edit `cv/cv.tex`. It contains the CV content and shared layout
commands, including the Awards section. Escape LaTeX special characters such as
`\&`, `\%`, and `\$` in your text.

Preview your changes by running:

```bash
npm run build:cv
```

Open `public/cv.pdf` to review the result. The compiler requires `pdflatex` on
your PATH (provided by MacTeX or TeX Live; already installed on this machine).

`npm run deploy` automatically compiles the CV before building and publishing
the website. Compilation errors or overflowing content stop deployment and
leave the last successful PDF intact. Keep both `cv/cv.tex` and `public/cv.pdf` in
version control. The site's CV link remains `/cv.pdf`.
