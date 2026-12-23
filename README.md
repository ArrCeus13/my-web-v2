# Arriza Portfolio 2.0

Full rebuild of `ArrCeus13/my-web`, using Next.js App Router, React, TypeScript, modular CSS, and optional Supabase contact storage. No old assets or secrets are bundled. Public content is based on the supplied CV, with sensitive operational numbers, home address, phone number and internal screenshots omitted. English is the default; main portfolio includes Indonesian copy (technical terms, credential names and resume remain English).

## 1. Local development

Use Node.js 22 LTS (minimum 20.9 for Next.js, tests use Node 22). Open this folder in VS Code.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Then run `npm run typecheck`, `npm test`, and `npm run build`. Commit the generated `package-lock.json` after installing. No dependency lock is included because registry access was unavailable when authoring this package. Before deploying, review resolved dependencies and security updates. Use `npm start` after a successful build to test production mode.

## 2. Structure

- `src/app/`: routes, metadata, sitemap, robots, resume, server-side API endpoints.
- `src/components/`: React UI split by functionality.
- `src/data/profile.ts` and `projects.ts`: editable content and translations.
- `src/styles/`: tokens, global styles, components, mobile/print/reduced-motion rules.
- `src/lib/`: independent simulator and contact validation logic.
- `public/assets/`: place public images and credential files here.
- `supabase/schema.sql`: optional contact storage schema.
- `tests/`: Node unit tests for calculation and contact validation.

## 3. Replace placeholder assets

Copy ONLY public-approved assets from the old repository. Set `profile.photo` in `src/data/profile.ts` to `/assets/profile.webp`; assign `image` and `link` on project entries, and `file` on learning entries as appropriate. For example `file: '/assets/certificates/bangkit.pdf'`. No actual credential files were supplied; do not present a course as independently verified without evidence. Hero's 3D effect uses CSS transforms (no Three.js dependency). The assistant is a curated FAQ, not a generative AI chatbot. Resume is a public English HTML route with print/save PDF, not the uploaded private CV.

## 4. Optional contact API with Supabase

The site works without environment variables; contact form returns an explicit not-configured message and direct email remains available. The API saves a message, it does not email a notification.

1. In Supabase SQL Editor, run `supabase/schema.sql`. It creates a **new** `portfolio_messages` table and does not overwrite old contact tables. Back up existing data before any migration.
2. Copy `.env.example` to `.env.local`. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` with values from your own project. Never prefix these secrets with `NEXT_PUBLIC_` or commit them. Set the same server-side environment variables in Vercel when deploying. Restart the dev server after changes.
3. Submit a test message; confirm the row in the Supabase dashboard. The form has length validation, same-origin check when Origin is present, a honeypot and RLS without public policies. Before opening to unrestricted traffic, add durable rate limiting and/or CAPTCHA (honeypot alone does not stop abuse), configure retention/deletion, and review the privacy notice. The service-role key has privileged access; keep it server-only. You can leave the form unconfigured until these controls are ready.

## 5. GitHub API

`GET /api/github` requests public profile stats and up to six recent public repos from `ArrCeus13`. Cached for 15 minutes; the UI loads when the section comes into view, and uses a direct link if unavailable. `GITHUB_TOKEN` is optional; use a minimally scoped server-side token only if necessary. No mock stats are displayed.

## 6. Deploy safely on Vercel

Recommended: create a **new GitHub repository** and a new Vercel project first, to preserve the live website and its contact data. Import the new repo, choose Next.js framework preset, root directory this package, and leave default build/install settings. Add optional variables. Verify preview, then transfer your existing domain or project settings if desired. For a new repo:

```sh
git init -b main
git add .
git commit -m "Rebuild portfolio with Next.js"
git remote add origin https://github.com/ArrCeus13/my-web-v2.git
git push -u origin main
```

Create that repository on GitHub before using the remote command. The name is only a suggestion. Alternatively create a `portfolio-v2` branch in the old repository and replace its frontend and Express/Vercel routing config deliberately; do not delete the original `.git` directory, environment variables or data. Old `server.js`, `api/` and `vercel.json` are not used by the new Next.js app. Do not merge until preview works. If keeping an alternate domain, update canonical URLs in `src/app/layout.tsx`, `sitemap.ts`, `robots.ts` and `profile.ts`.

## 7. Verification status and launch checklist

- Pure logic unit tests ran successfully in Node 22: inventory and contact input validation.
- npm installation, Next.js build, React browser interaction and live API integration were not possible in the authoring environment (DNS/network blocked). Run locally and test before production. The static layout preview, if supplied separately, is not the interactive Next.js application.
- Review all CV dates and public contact info. Request employer permission before adding internal figures, screenshots or documents.
- Check mobile menu, theme and locale persistence, keyboard navigation, project search/filter and case-study modal, inventory slider/reset, resume printing, FAQ, and GitHub loading/error states.
- Check contact success/failure and row storage with your credentials. Add rate limiting / CAPTCHA before public deployment.
- Add photos, actual project links and certificates. Social preview image is PNG; test its appearance on social networks. Check SEO and Lighthouse against the actual Vercel preview.
- No direct changes were made to the existing GitHub repository or production website.
