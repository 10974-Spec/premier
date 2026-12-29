# GLC Consulting Website

Website for Churchill Okore Global Leadership Consulting.

## Development

Run `npm install` and `npm run dev` to start the local website. Run `npm run build` to create the production build.

## Admin and bookings

Routes include `/booking`, `/faq`, `/privacy`, `/terms` and detail pages for services, books and blog posts. Without Supabase configured, booking and book orders fall back to pre-filled email and say so plainly. The `/admin` route provides protected consultation, blog, and book management. Supabase setup, database migration, storage policies, and hosting environment variables are documented in [SUPABASE_SETUP.md](SUPABASE_SETUP.md).
