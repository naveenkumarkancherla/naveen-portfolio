# Naveenkumar Kancherla — Portfolio

A production-grade personal portfolio with a **public site** and a **password-protected admin panel** for editing every piece of content — no code changes required.

- **Framework:** Next.js 14 (App Router, TypeScript)
- **Styling:** Tailwind CSS + Framer Motion (dark/light mode)
- **Backend:** Supabase (Postgres + Auth + Storage) with Row Level Security
- **Hosting:** Vercel (free tier)

The site works out of the box using bundled fallback content, so you can develop and preview immediately. Connect Supabase to make it editable and live.

---

## Table of contents

1. [Quick start (local)](#1-quick-start-local)
2. [Set up Supabase](#2-set-up-supabase)
3. [Create your admin user](#3-create-your-admin-user)
4. [Using the admin panel](#4-using-the-admin-panel)
5. [Deploy to Vercel](#5-deploy-to-vercel)
6. [Project structure](#6-project-structure)
7. [Troubleshooting](#7-troubleshooting)

---

## 1. Quick start (local)

**Requirements:** Node.js 18.18+ (Node 20 recommended — see `.nvmrc`).

```bash
# install dependencies
npm install

# copy env template (fill it in later — the site runs without it)
cp .env.example .env.local

# run the dev server
npm run dev
```

Open **http://localhost:3000**. Until Supabase is connected, the site shows built-in
seed content and the admin panel shows a "connect Supabase" notice.

Useful scripts:

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Run the production build locally |
| `npm run typecheck` | TypeScript type-check |

---

## 2. Set up Supabase

1. Create a free project at **https://supabase.com** (New project → pick a name + DB password → wait ~2 min).
2. **Get your keys:** Dashboard → **Project Settings → API**. Copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

   Put both in `.env.local`:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

   > The `service_role` key is **not** used by this app. All writes go through
   > Supabase Auth + Row Level Security with the anon key. Never expose the
   > service_role key client-side.

3. **Create the tables + policies:** Dashboard → **SQL Editor → New query**, paste the
   entire contents of [`supabase/schema.sql`](supabase/schema.sql), and **Run**.
   This creates all tables, Row Level Security policies (public read / admin write),
   and a public **`portfolio`** Storage bucket for images and your resume.

4. **Seed your content:** Open a new query, paste [`supabase/seed.sql`](supabase/seed.sql),
   and **Run**. This loads your bio, skills, experience, projects, achievements,
   certifications, education, and social links. (Safe to re-run — it clears content
   tables first but keeps contact `messages`.)

5. Restart `npm run dev`. The site now reads from Supabase.

---

## 3. Create your admin user

There is **no public sign-up** — you create your single admin account manually.

1. Dashboard → **Authentication → Users → Add user → Create new user**.
2. Enter **your email** and a **strong password**. Tick **"Auto Confirm User"** so you
   can log in immediately.
3. (Recommended) Dashboard → **Authentication → Providers → Email** and turn
   **"Allow new users to sign up" OFF**, so no one else can register.

Now visit **http://localhost:3000/admin/login** and sign in.

> Any authenticated user can edit content (RLS uses the `authenticated` role). Because
> sign-up is disabled and you're the only user, that's just you. If you ever want to
> hard-restrict writes to a specific email, tighten the `auth_write_*` policies in
> `schema.sql` to check `auth.jwt() ->> 'email' = 'you@example.com'`.

---

## 4. Using the admin panel

Go to **`/admin`** (redirects to `/admin/login` if you're not signed in). Tabs:

- **Profile** — name, title, tagline, bio, contact info, languages, **photo upload**, **resume PDF upload**
- **Skills** — name, category, proficiency (0–100), order
- **Experience** — role, company, dates (leave *End date* blank for "Present"), location, work type, logo, bullet points
- **Projects** — title, description, tech tags, source/demo links, screenshot, **featured** toggle
- **Achievements**, **Certifications**, **Education** — titles, years, descriptions, links
- **Links** — social/contact links (icon keys: `github`, `linkedin`, `code` for LeetCode, `code-2` for GeeksforGeeks, `instagram`, `globe`, …)
- **Messages** — contact-form submissions (mark read/unread, delete)

Edits are saved to Supabase. The public site uses **ISR (revalidate every 60s)**, so
changes appear within a minute without a redeploy — or trigger an immediate redeploy
on Vercel if you want them instantly.

---

## 5. Deploy to Vercel

1. Push this repo to GitHub.
2. Go to **https://vercel.com/new**, import the repo. Framework auto-detects as **Next.js**.
3. Add **Environment Variables** (Project Settings → Environment Variables):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` → your production URL (e.g. `https://your-name.vercel.app`)
4. **Deploy.** Your site is live on a free `*.vercel.app` subdomain.
5. **Custom domain (optional):** Project → Settings → Domains → add your domain and
   follow the DNS steps. Update `NEXT_PUBLIC_SITE_URL` to match.

Vercel runs Node 20+ by default, so the build is fully compatible.

---

## 6. Project structure

```
supabase/
  schema.sql            # tables, RLS policies, storage bucket
  seed.sql              # initial content
src/
  app/
    page.tsx            # public homepage (assembles all sections)
    layout.tsx          # fonts, theme provider, metadata
    globals.css         # design tokens (light/dark) + components
    actions/contact.ts  # contact form server action → messages table
    admin/
      page.tsx          # protected dashboard
      login/page.tsx    # login
  components/
    public/             # Hero, About, Skills, Experience, Projects, ...
    admin/              # dashboard, generic CRUD, profile & messages editors
    ui/                 # Section + scroll-reveal primitives
    theme-*.tsx         # dark/light toggle
  lib/
    supabase/           # browser/server/middleware clients + env helpers
    data.ts             # server-side content fetch (falls back to seed)
    fallback.ts         # bundled content used before Supabase is connected
    types.ts            # shared TypeScript types
  middleware.ts         # protects /admin, refreshes auth session
```

---

## 7. Troubleshooting

- **Admin login says "Supabase isn't connected":** env vars missing/typo'd. Confirm
  `.env.local` has both `NEXT_PUBLIC_SUPABASE_*` values and restart the dev server.
- **"Invalid login credentials":** create the user in Supabase (step 3) and ensure it's
  confirmed (Auto Confirm).
- **Images/resume won't upload:** run `schema.sql` (it creates the `portfolio` bucket +
  policies) and make sure you're logged into `/admin`.
- **Edits don't show on the site:** wait up to 60s (ISR), hard-refresh, or redeploy.
- **Node version warnings on `npm install`:** the app targets Node 18.18+; use Node 20
  (`nvm use`) for the smoothest experience.
