# SOURAJITVFX SENSI

A responsive sensitivity generator for Free Fire, BGMI, COD Mobile, and universal FPS baselines. The community feature lets players post a rated settings profile, share a deep link, sort/filter community builds, and upvote helpful setups. Shared community data uses Supabase; it remains unavailable until the project setup below is completed.

## Run locally

Serve the `public/` directory with any static HTTP server. For example:

```sh
python3 -m http.server 3000 --bind 0.0.0.0 --directory public
```

The community area displays a setup notice until the Supabase configuration is supplied at build time.

## Deploy to Vercel

Import the GitHub repository into Vercel. `vercel.json` runs `pnpm build` and publishes `dist/`. Add the two public build variables below to Vercel (Production and any Preview environments you use), then redeploy after changing them.

## Enable shared reviews and votes

1. Create a Supabase project and open its SQL Editor.
2. Run [`supabase/schema.sql`](supabase/schema.sql) to create the community tables, constraints, vote counter, and row-level security policies.
3. In Supabase Authentication settings, enable **Anonymous Sign-Ins**. The app creates a guest session only when a player posts or votes; no email, profile account, or password is required.
4. In Vercel Project Settings → Environment Variables, set:

   - `SUPABASE_URL` — the Supabase Project URL.
   - `SUPABASE_ANON_KEY` — the legacy `anon` public key from Supabase API settings.

5. Redeploy the Vercel project. Once the build variables are present, the community feed, review form, shared links, and votes connect to Supabase.

The anon key is intentionally public and is restricted by the SQL schema's row-level security. **Never add a Supabase `service_role` key or other secret key to Vercel build variables or browser code.** The database enforces one vote per anonymous Supabase user per review and prevents voting on one's own post. Guest accounts are device/browser sessions rather than verified identities, so this is basic community voting—not strong identity or bot-proof verification. Public reviews cannot be edited/deleted by guests; plan moderation before inviting a large public audience.

## Device recommendations

The catalogue includes commonly searched Apple, Samsung, OnePlus, Xiaomi, POCO, Realme, Google, Vivo, iQOO, Motorola, Nothing, OPPO, Infinix, and Tecno models. Unlisted phones can use a clearly labeled baseline. Sensitivity profiles are starting recommendations and should be calibrated in each game's training mode.
