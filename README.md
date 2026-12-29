# Shubham Gupta's portfolio

![Preview](public/og.png)

My personal site: experience, case studies, articles and a few browser games. Live at
[shubhamxgupta.github.io](https://shubhamxgupta.github.io).

Built with Next.js, TypeScript and Tailwind CSS, exported as static files and hosted on GitHub Pages.

## Run it

```bash
npm install
npm run dev
```

## Test it

The browser tests run against the static export and need Google Chrome.

```bash
npm run build
npm test
```

`npm start` serves the built site the way GitHub Pages does.

## Change the content

Everything lives in `src/data/`:

| File | What it holds |
|------|---------------|
| `experience.ts` | Jobs and education |
| `caseStudies.ts` | Case studies |
| `projects.ts` | Projects and demos |
| `writings.ts` | Articles, in Markdown |
| `navigation.ts` | Menu entries, social links, email |
| `leetcode.json` | LeetCode stats (fallback copy) |

New articles and case studies get their page, share image, sitemap entry and RSS item automatically. In an article, a
code block marked `flow` is drawn as a diagram: the first line is its name, each other line is a step.

## Deployment

Every push to `main` builds, tests and deploys. The same workflow runs once a day to refresh the LeetCode stats; nothing
is committed. If a test fails, the current version stays online.
