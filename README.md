# RonkeMoon

Next.js App Router website based on the supplied Ronkemoon.pdf brief.

Run `npm install`, then `npm run dev`. Production: `npm run build`.

The site exports static pages to `out/`. All main navigation routes are implemented.

Official social links, public wallet addresses, and blockchain data remain pending. No gameplay, financial product, or investment transaction is enabled.

## Images

Source images stay in `public/images`; `npm run optimize:images` creates resized WebP versions used by the site. The optimization runs automatically before development and production builds.

## Supabase

Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local. Never use a secret or service-role key for these public variables.

Run supabase/migrations/202611140001_investor_inquiries.sql in your project's SQL Editor to create the inquiry table and insert-only permissions. Visitors cannot read, update, or delete inquiries. Review inquiries privately in Supabase's Table Editor.

Run `node scripts/check-supabase.mjs` to check connectivity without printing keys or retrieving inquiry data. Restart the dev server after changing environment variables; production static exports require a rebuild.

The investor inquiry form submits directly to Supabase's REST API. It includes input constraints, explicit consent, loading and error states, and a honeypot. The honeypot is basic spam deterrence; it is not rate limiting. Public submissions should gain server-verified CAPTCHA/rate limiting if abuse occurs.
