# GLC Consulting Website

Website for Churchill Okore Global Leadership Consulting — strategic leadership
development, organizational transformation, business strategy, culture and change
management, and executive coaching. Based in Nairobi, Kenya.

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About GLC |
| `/services`, `/services/:slug` | Services and per-service detail |
| `/books`, `/books/:slug` | Bookstore and book detail (search, format filter, sort, order dialog) |
| `/blog`, `/blog/:slug` | Insights (search, category filter, sort) and article pages |
| `/booking` | Consultation request (service pre-selectable via `?service=`) |
| `/contact` | Contact details and message form |
| `/faq` | Frequently asked questions (searchable) |
| `/privacy`, `/terms` | Privacy policy and terms of use |
| `/admin` | Protected admin: overview, consultations, blog posts, books |

## Development

```bash
npm install
npm run dev        # http://localhost:8080
npm run typecheck
npm run lint
npm test
npm run build      # typecheck + production build
npm run preview    # serve the production build on http://localhost:4173
```

## Content and admin

The public site works without a backend using the fallback content in
`src/data/` (blog posts, books, services). The `/admin` route provides protected
consultation, blog and book management once Supabase is connected — setup,
migrations, storage policies and hosting variables are documented in
[SUPABASE_SETUP.md](SUPABASE_SETUP.md).

Honest fallbacks when services are not configured:

- **Booking** — without Supabase, the form saves the request on the visitor's
  device and offers a pre-filled email to GLC. It never claims the request was
  received.
- **Book orders** — while `src/data/payment.ts` still contains placeholder
  M-Pesa details, the order dialog offers an email order instead of showing
  payment numbers. Replace the placeholders (and the placeholder phone number)
  before accepting orders.
- **Contact form** — opens the visitor's own email app with the message ready
  to send.

## Design system

- Brand palette: original GLC dark blue + golden — navy `#0f1f3d`,
  navy-light `#1f3051`, navy-dark `#071022`, gold `#d1af61`,
  gold-light `#e2c98d`, gold-dark `#b8933d`, cream `#f8f6f2`, white.
  Poppins 400/500/600/700 — self-hosted latin woff2 in `public/fonts/`,
  preloaded, no Google Fonts.
- Icons: Hugeicons Stroke Rounded only, via the central map in
  `src/components/icons.tsx` (stroke 1.8, no icon background shapes).
- Illustrations: Storyset (Amico), recoloured to the palette, background
  layer removed, card-less on the page — see `docs/illustrations-storyset.md`.
- Images: WebP with responsive `srcset`; routes are code-split so Admin and
  Supabase stay out of the initial bundle.
