# Supabase Setup

The public website can be previewed without Supabase using its sample content. Admin publishing and saved consultation requests require a Supabase project.

## Configure the project

1. Create a Supabase project.
2. In the Supabase SQL Editor, run the migrations in order:
   - `supabase/migrations/202611110001_site_admin_content.sql`
   - `supabase/migrations/202612010001_consultation_booking_service.sql`
3. In Supabase Authentication, create an admin user with email and password. Do not enable public sign-ups.
4. Copy that user's UUID from the Auth users list, then run this in the SQL Editor, replacing the placeholder:

   ```sql
   insert into public.site_admins (user_id)
   values ('AUTH_USER_UUID');
   ```

5. Copy the project URL and anon/publishable key from the Supabase API settings into a local `.env.local` file:

   ```text
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-or-publishable-key
   ```

6. Add those same two variables to the published site's hosting environment and redeploy. Never put a Supabase `service_role` key in this frontend project.
7. Open `/admin` on the deployed site and sign in with the admin account.

The migrations create the content tables, consultation requests, storage buckets, and row-level security policies. Public visitors can read published blog posts and books and submit consultation requests, including their selected consultation type. Only user IDs listed in `site_admins` can read booking requests, manage content, or upload media. Uploaded book PDFs are private and can only be opened by an admin.

Consultation preferences are stored in East Africa Time. The admin must contact the requester to confirm the final appointment time; no calendar invitation or email notification is sent automatically. Book purchases currently show manual M-Pesa instructions; replace the placeholder merchant and contact details in `src/data/payment.ts` before accepting orders.