# Making Atlas

Making Atlas is a self-paced learning site for cooking, drawing, photography, and video. Each subject takes you from a guided lesson to a concrete project, with reference material and a journal for tracking what you tried.

**[Explore Making Atlas on GitHub Pages](https://ezraweng21.github.io/makingatlas/)**

## Why I built this

I wanted to spend more of my free time making things. Cooking and photography were the hobbies I wanted to take further, and I also wanted to try drawing and making videos. I built Making Atlas to keep lessons, references, and practice exercises for all four in one place I could come back to.

## What you can do

- Follow a guided path through one of four creative subjects.
- Work through hands-on lessons and use downloadable references, including a shot-list template.
- Track lesson progress in your browser. Sign in to the [private practice journal](https://making-atlas.ezraweng21.chatgpt.site/journal) to save attempts and photos across devices.

## Run locally

Use Node.js 22.13 or later. The development server prints the local URL.

```sh
npm ci
npm run dev
```

The public lessons and references are the easiest starting point locally. The hosted journal uses ChatGPT sign-in, Cloudflare D1 for records, and R2 for media.

## Project structure

- `app/` contains the courses, references, practice paths, and journal routes.
- `components/` contains reusable interface components.
- `drizzle/` contains database migrations.
- `public/` contains illustrations and downloads.

Making Atlas uses TypeScript, React, and Vinext. GitHub Pages publishes the public guides, practice pages, and references from the `codex/github-pages` branch.
