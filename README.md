# Svelte 5 portfolio template

A personal site and Markdown blog built with Svelte 5, SvelteKit, Tailwind CSS, and [shadcn-svelte](https://www.shadcn-svelte.com/).
Inspired by the [Magic UI portfolio template](https://magicui.design/) by [Dillion Verma](https://github.com/dillionverma).

## Run it locally

Use Node.js 24 or later and [pnpm](https://pnpm.io/installation).

```bash
git clone https://github.com/SikandarJODD/portfolio-template
cd portfolio-template
pnpm install
pnpm dev
```

## Make it yours

1. Edit [resume.ts](src/lib/data/resume.ts) with your name, bio, photo, work, projects, and contact links. Point the Projects link to `/#projects` and open your links to check they work.
2. Update the greeting and intro on the [homepage](src/routes/%2Bpage.svelte). Replace the [favicon](static/favicon.png) and swap the [sample posts](src/content) for your own.

## Before you publish

- In [resume.ts](src/lib/data/resume.ts), set `url` to your live homepage, write a short `description`, and set `img` to the full HTTPS URL of your social preview image.
- Give each page its own title, description, and canonical URL in `<svelte:head>`. Remove the sample verification tags from the [homepage](src/routes/%2Bpage.svelte) or replace them with your own.
- When you have a live sitemap, add its full URL to [robots.txt](static/robots.txt) on a line starting with `Sitemap:`. Submit the sitemap in [Google Search Console](https://search.google.com/search-console/).

## Add an optional `llms.txt`

Create `static/llms.txt` to publish it at `/llms.txt`. Use your name as the heading, add a one-line bio, and link to public pages using their live URLs. [Read the `llms.txt` proposal](https://llmstxt.org/).

```markdown
# Alex Morgan

> Frontend developer writing about Svelte and accessible UI.

## Portfolio

- [About Alex](https://alex.example/)
- [Projects](https://alex.example/#projects)
- [Blog](https://alex.example/blog)
```
