# Strength Arena

React + Vite website for Strength Arena Sports & Fitness in Davangere.

## Local development

Install dependencies with `npm ci`, then run `npm run dev`.
Run `npm run lint` and `npm run build` before pushing changes.
`npm run preview` serves the production build locally.

## Pages

- `/`: gym information, staff, memberships, facility gallery, events and contacts.
- `/privacy-policy`, `/refund-policy`, `/terms`: policy pages.
- `/checkout`: New Year Inferno checkout bridge. This route requires the incoming
  `orderId` and `token` query parameters. It loads Razorpay and uses the external
  `https://newyearinferno.in/api` service; no payment backend is hosted here.
  Preserve this route and its redirect behavior for the New Year website.

Vercel rewrites in `vercel.json` support direct access to client-side routes.
Homepage sections live in `src/components`; membership content is in
`Memberships.jsx`. Public assets are served from `public`.

The homepage uses the silent, optimized gym video behind the hero, with a static photo for reduced motion, data saving and video errors. The interactive 3D barbell loads separately on larger screens. The founder photo is served as WebP. The footer credits Vebgenix as digital partner.
