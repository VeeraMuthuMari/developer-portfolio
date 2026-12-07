# Veeramuthumari S — Developer Portfolio

A frontend-only personal portfolio built with Vue 3, Vite, Vue Router and CSS.

## Requirements
- Node.js 18+ for development and builds
- Node.js 22.12+ for Wrangler deployment
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the Production URL printed by Vite (normally https://developer-portfolio.veeramuthumari2.workers.dev/).

## Vue DevTools
Vue DevTools is enabled by default during development. Disable it for one run with:
```bash
VITE_ENABLE_VUE_DEVTOOLS=false npm run dev
```
Or set `VITE_ENABLE_VUE_DEVTOOLS=false` in a local `.env` file. Production builds do not load the DevTools plugin.

## Production build
```bash
npm run build
npm run preview
```

## Cloudflare Workers deployment
The project is configured to publish the Vite `dist` output as a static SPA.
In Cloudflare Workers Builds, use:

- Build command: `npm run build`
- Deploy command: `npm run deploy`

The deploy command requires Cloudflare authentication in the build environment.

## Pages
- `/` Home
- `/about` About
- `/skills` Skills
- `/experience` Experience
- `/projects` Projects
- `/services` Services
- `/contact` Contact

## Customize before publishing
1. Update `src/data/profile.js` with your real email and social profile URLs.
2. Update project descriptions and technology lists in `src/data/projects.js` to include only details you can publicly share.
3. Update career details in `src/data/experience.js`.
4. Add your résumé at `public/resume/Veeramuthumari_S_Resume.pdf`.
5. Add your own profile photo if desired; the current hero uses a stylized placeholder.
6. Configure hosting to rewrite unknown paths to `index.html` so Vue Router history URLs work.

## Contact form
The contact form is frontend-only. It opens the visitor's default email application using a `mailto:` link. It does not store submissions or send data to a server.
