# profile

Personal profile site for konakona (Samuel He), served at <https://konakona.dev>.
It's a static [Astro](https://astro.build) site with English (`/`) and
Simplified Chinese (`/zh/`) pages. The blog lives separately at
<https://blog.konakona.dev>.

## Commands

```bash
npm install
npm run dev       # local dev server at http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve dist/ locally
npm run check     # type-check .astro and .ts files
```

## Layout

- `src/i18n.ts` holds all copy, project entries, and links. Both locales
  implement the same `Strings` type, so a missing translation fails
  `npm run check`.
- `src/components/Profile.astro` is the page; `src/pages/index.astro` and
  `src/pages/zh/index.astro` render it per locale. Only the Chinese page loads
  Noto Serif SC.
- `src/lib/posts.ts` reads the posts outside folders from the blog's RSS feeds at
  build time. If the fetch fails, the build still succeeds and the page shows a
  link to the blog instead.
- `src/styles/global.css` holds all styles. Light and dark mode follow the
  system setting.

In the browser, a small script in `Profile.astro` then refreshes that list from
`/feeds/en.xml` or `/feeds/zh.xml`, so new posts appear without a deployment.
Nginx serves those paths from the blog's files on the same server
(`deploy/nginx.conf`). They don't exist in local dev, where the built list stays.

Deployment notes are kept locally in `DEPLOY.md`, which is not tracked.

Cloudflare Web Analytics is loaded by `public/analytics.js` after `window.load`.
The existing token, SPA mode and EU exclusion are preserved. Deploy the loader
before enabling the shared Cloudflare rule that disables automatic injection
for this hostname. The cutover is documented in the Blog repository
(`docs/analytics.md`).

## License

The code is under the [MIT License](LICENSE). The avatar
(`src/assets/avatar.jpg`, `public/avatar.jpg`) is a frame from the anime
*K-On!*. It isn't covered by that license and belongs to its rights holders.
