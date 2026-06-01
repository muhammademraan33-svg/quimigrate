# Quimigrate.AI — Website

A fast, accessible 3-page micro-site for **Quimigrate.AI**, the AI assistant that
guides individuals and law firms through immigration-form preparation. Built to
mirror the airy, light-green brand of [Quimigrate.com](https://quimigrate.com).

- **Pages:** Home, About Us, Contact Us (with a law-firm intake form)
- **Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4
- **Performance:** every page is statically pre-rendered → sub-2s loads, ideal for
  the free tier of Vercel/Netlify.

---

## 1. Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

Requirements: Node.js 18.18+ (tested on Node 22).

---

## 2. Editing content (your "mini CMS")

**You do not need to touch any layout or React code to change copy.** Every
headline, paragraph, button label, link, and form option lives in one file:

```
src/content/site.ts
```

Open it, edit the text between the quotes, save, and redeploy. The file is fully
commented and grouped by page (`home`, `about`, `contact`, `footer`). Common edits:

| Want to change…                | Edit in `src/content/site.ts`           |
| ------------------------------ | --------------------------------------- |
| The app / sign-up button link  | `brand.appUrl`                          |
| Contact email                  | `brand.email`                           |
| Any headline or paragraph      | the matching `title` / `subtitle` / `paragraphs` |
| Firm-size / caseload options   | `contact.form.firmSizes` / `caseloads`  |
| Success message after submit   | `contact.form.successTitle` / `successBody` |
| Footer links & legal text      | `footer`                                |

> Prefer a visual editor? This file is also easy to connect to a Git-based CMS
> later (Decap/Netlify CMS, TinaCMS, or Sanity). Ask and we can wire one up.

### Brand logo & favicon

- The header/footer logo is the official wordmark at `public/logo.png` — replace
  that file (keep the name) to update it everywhere.
- The browser-tab favicon is `src/app/icon.svg` (a square version of the mark).

### Swapping illustrations for real screenshots

1. Drop your image into the `public/` folder, e.g. `public/screenshots/chat.png`.
2. In the Home hero (`src/app/page.tsx`) replace `<HeroIllustration />` with:

```tsx
import Image from "next/image";
<Image src="/screenshots/chat.png" alt="Quimigrate.AI chat" width={520} height={440} />
```

---

## 3. Re-theming the brand

All brand colors and tokens are defined once at the top of
`src/app/globals.css` under `@theme`:

- `--color-brand-*` — the teal-emerald accent (matches Quimigrate.com's green).
- `--color-night-*` — the dark charcoal-teal surfaces used by the header, page
  heroes, and footer.
- Typography pairs an elegant serif (`--font-serif`, Playfair Display) for
  display headings with a clean sans for body copy, mirroring the live site.

Change these values to recolor/re-type the whole site at once.

---

## 4. Editable illustration source files

All illustrations are original, minimalist vectors (chat bubbles, checklists,
documents, a privacy shield). You get them two ways:

- **As React components** (used by the site): `src/components/illustrations/`
- **As standalone, editable `.svg` files** (open in Figma / Illustrator /
  Inkscape): `public/illustrations/`
  - `chat-interface.svg` — Home hero
  - `privacy-shield.svg` — About privacy section
  - `icon-chat.svg`, `icon-checklist.svg`, `icon-document.svg` — feature icons
  - `logo.svg` — brand mark

---

## 5. Connect the contact form to email or your CRM

The intake form already validates input, shows inline errors, and displays a
success message. It also POSTs to `src/app/api/contact/route.ts`, which delivers
the lead wherever you choose. Pick **one** option and set the env vars (in Vercel:
*Project → Settings → Environment Variables*; locally: a `.env.local` file):

**Option A — Email via [Resend](https://resend.com) (simplest):**

```
RESEND_API_KEY=re_xxxxxxxx
LEADS_TO_EMAIL=you@yourfirm.com
LEADS_FROM_EMAIL=Quimigrate.AI <leads@yourdomain.com>   # optional
```

**Option B — Any CRM / automation (HubSpot, Zapier, Make, Salesforce…):**

```
LEADS_WEBHOOK_URL=https://hooks.zapier.com/...
```

If neither is set, leads are logged to the server console and the visitor still
sees the success message — so nothing breaks before you configure delivery.

> Want a no-backend route instead? You can point the form at
> [Formspree](https://formspree.io) by changing the `fetch` URL in
> `src/components/ContactForm.tsx`.

---

## 6. Deploy

### Vercel (recommended)

1. Push this folder to a GitHub repo.
2. In Vercel, **Add New → Project → Import** the repo. Defaults are correct
   (Framework: Next.js). Click **Deploy**.
3. Add any contact-form env vars (section 5) and redeploy.

### Netlify

A `netlify.toml` is included with the official Next.js plugin. Import the repo in
Netlify and deploy — no extra config needed. Add env vars under *Site settings →
Environment variables*.

---

## 7. Project structure

```
src/
  app/
    layout.tsx            # shared shell: <Navbar/> + <Footer/> + SEO metadata
    page.tsx              # Home
    about/page.tsx        # About Us
    contact/page.tsx      # Contact Us
    api/contact/route.ts  # form delivery (email / CRM)
    icon.svg              # favicon / app icon
    sitemap.ts robots.ts  # SEO (auto-generates sitemap.xml + robots.txt)
    globals.css           # brand tokens & base styles
  components/
    Navbar.tsx  Footer.tsx  Button.tsx  SectionHeading.tsx  ContactForm.tsx
    illustrations/        # Logo, Icons, HeroIllustration, PrivacyIllustration
  content/
    site.ts               # ← all editable copy lives here
public/
  illustrations/          # editable .svg source files
```

---

## 8. Accessibility & quality notes

- Semantic landmarks, labelled form fields, `aria-invalid` + inline error text.
- Keyboard-friendly nav and focus-visible rings throughout.
- Respects `prefers-reduced-motion`.
- Responsive across mobile, tablet, and desktop.
- Two revision rounds are included — send precise feedback and we'll iterate.
