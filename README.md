# ZORIQ — Digital Growth Agency Website

**Tagline:** *We Build. We Brand. We Grow.*

A production-ready digital agency website built for **ZORIQ** using the **ZORIQ Liquid Glass Experience** design system — combining Apple-inspired liquid glass UI, interactive Three.js / React Three Fiber 3D hero elements, smooth Framer Motion transitions, alternating dark and light editorial sections, and responsive mobile-first layouts.

---

## Tech Stack

- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS** (custom ZORIQ color tokens & liquid glass utilities)
- **Framer Motion** (scroll reveals, layout transitions, reduced-motion support)
- **Three.js**, **@react-three/fiber**, **@react-three/drei** (interactive 3D liquid glass hero with mobile/WebGL fallback)
- **Lucide React** (crisp UI & service icons)
- **Supabase** (optional backend integration for contact form submissions)

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Environment Variables & Form Backend

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Configure one of the following options for the Contact Form:

1. **Supabase** (recommended):
   - Create a Supabase project and a `contact_inquiries` table (`full_name`, `business_name`, `email`, `phone`, `service`, `budget`, `message`, `created_at`).
   - Enable Row Level Security (RLS) with an `INSERT` policy for `anon` users.
   - Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` (or in your hosting dashboard).
2. **Formspree / Web3Forms**:
   - Set `VITE_FORM_ENDPOINT` to your endpoint URL.
3. **Preview Mode**:
   - When no backend environment variables are set, the form validates all fields and runs in safe preview mode.

> **Security Note:** Never commit `.env` or secret service-role keys to version control. Only public anon keys or public form endpoints belong in `VITE_*` variables.

---

## Deployment

### Vercel
1. Import the repository into [Vercel](https://vercel.com).
2. Framework preset: **Vite** (`npm run build`, output directory `dist`).
3. Add your `VITE_*` environment variables in Project Settings -> Environment Variables.
4. Deploy. `vercel.json` is pre-configured with SPA rewrites and security headers.

### Netlify
1. Connect the repository in [Netlify](https://netlify.com).
2. Build command: `npm run build`, Publish directory: `dist`.
3. Add your `VITE_*` environment variables under Site Configuration -> Environment Variables.
4. Deploy. `netlify.toml` is pre-configured with SPA redirects and security headers.

### Custom Domain Setup
1. In Vercel or Netlify, navigate to **Domains** and add your custom domain (e.g., `zoriq.agency`).
2. Update your DNS records (`A` / `CNAME`) at your domain registrar as instructed by the host.
3. SSL/TLS certificates are provisioned automatically.
4. Update `public/sitemap.xml` and `public/robots.txt` with your live domain URL.
