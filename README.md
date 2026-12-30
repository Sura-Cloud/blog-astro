# Blog

A blog made with [Astro](https://astro.build). You write in Markdown, every post has its own color, and there is an RSS feed. It fits Sura's Free plan.

## Put it online

1. Publish this folder on [Sura](https://suracloud.dev). There is nothing to configure.
2. Put the address Sura gave you in `astro.config.mjs` and deploy again. The RSS feed uses it.

## Make it yours

- Posts: each `.md` file in `src/content/posts` is one. Copy one, change the lines at the top and write. `draft: true` hides it.
- Name and texts: `src/site.js`.

## Run it on your computer

```sh
npm install
npm run dev
```
