# Making Atlas

Making Atlas is a self-paced learning site for cooking, drawing, photography, and video. Each subject takes you from a guided lesson to a concrete project, with reference material and a journal for tracking what you tried.

**[Explore the live site](https://making-atlas.ezraweng21.chatgpt.site/)**

## What you can do

- Follow a guided path through one of four creative subjects.
- Work through hands-on lessons and use downloadable references, including a shot-list template.
- Sign in on the hosted site to use the practice journal and save evidence of your work.

## Run locally

Use Node.js 22.13 or later. The development server prints the local URL.

```sh
npm ci
npm run dev
```

The public lessons and references are the easiest starting point locally. The hosted journal uses ChatGPT sign-in, Cloudflare D1 for records, and R2 for media. Try those account features on the live site.

## Project structure

- `app/` contains the courses, references, practice paths, and journal routes.
- `components/` contains reusable interface components.
- `drizzle/` contains database migrations.
- `public/` contains illustrations and downloads.

Making Atlas uses TypeScript, React, and Vinext. The live version is hosted on ChatGPT Sites.
