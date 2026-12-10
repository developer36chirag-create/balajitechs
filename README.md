# Balaji Technologies — website rebuild

Next.js (App Router, JavaScript) rebuild of balajitechs.com.

## Run locally

```
npm install
npm run dev
```

## Contact form email setup

`app/api/contact/route.js` validates submissions and, if SMTP credentials
are present, emails them via `nodemailer`. Until configured it returns an
honest error telling visitors to call/email directly — it never fakes a
success response. Set these in `.env.local`:

```
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
CONTACT_TO_EMAIL=info@balajitechs.com
```

## Content that still needs verification from the client

- **Pricing packages** (Starter/Pro/Premium) — not found on the live site
  during the audit; no pricing page is linked in navigation. Add real
  package details once confirmed rather than inventing numbers.
- **Full blog article bodies** — only titles, dates and excerpts were
  recoverable from the live site's lazy-loaded listing; full post content
  should be exported from the original WordPress install.
- **Testimonials** — only two were found live (VeRAWonica, Jarrod); the
  original site's testimonial carousel may hold more.
- **Portfolio names** — labeled from each screenshot's filename/domain
  (e.g. "Bling Lane", "Royal Palm Properties"); confirm these against the
  client's real project list.
- **Social links** — LinkedIn/Instagram icons point to placeholder profile
  URLs; swap in the real handles.
- **GoHighLevel-specific landing page** (`/best-gohighlevel-developer-in-rajkot/`
  on the old site) was not migrated as its own page — folded into the CRM
  Management service page instead.
