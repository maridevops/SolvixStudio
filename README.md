# Solvix Studio — Commercial Agency Website

Official commercial website for **Solvix Studio** (*Creative & Digital Solutions*), built with React, TypeScript, Tailwind CSS, and an Express API layer for international lead intake, UTM attribution, and commercial automation.

---

## Quick Start (Local Development)

```bash
npm install
cp .env.example .env
npm run dev
```

The site and `/api/inquiries` endpoint run together on `http://localhost:3000`.

### Build, Type-Check & Unit Tests

```bash
npm run test
npm run lint
npm run build
```

---

## Publishing Without Buying a Domain First

You can publish Solvix Studio immediately to a public URL using either **Node hosting (Cloud Run / Render / Railway)** or **Vercel / Netlify**:

### Option A — Deploy Full-Stack (Recommended: Cloud Run, Render, or Railway)
1. Push this repository to GitHub.
2. Connect the repository to your hosting provider.
3. Configure Build Command: `npm run build` and Start Command: `npm start` (Node 22+ runs `server.ts` natively, or use `npx tsx server.ts` on Node 20).
4. Set environment variables from `.env.example` in your hosting dashboard (never commit `.env`).
5. Your app will receive a live HTTPS public URL right away—no custom domain required until you are ready.

### Option B — Deploy on Vercel or Netlify
1. Push this repository to GitHub and import into Vercel or Netlify.
2. Build Command: `npm run build` · Output Directory: `dist`.
3. For lead submissions on static/serverless hosting, connect `GOOGLE_SHEETS_WEBHOOK_URL` or `AUTOMATION_WEBHOOK_URL` through a serverless function or Formspree/Make endpoint, or deploy `server.ts` as a lightweight Node service.
4. Update `APP_URL` and `public/sitemap.xml` once you attach your custom domain.

---

## How to Update Services, Pricing, Contact Channels & Stripe Links

All commercial content is centralized in **`src/config/siteConfig.ts`** so you do not need to dig through UI components:

- **Services**: Edit the `SERVICES` array (`title`, `highlight`, `deliverables`, `pricingNote`).
- **Plans & USD Pricing**: Edit the `PRICING_PLANS` array (`priceLabel`, `features`, `ctaLabel`, `featured`).
- **FAQ**: Edit the `FAQ_ITEMS` array.
- **Contact & Social Channels**: Set these environment variables (or update `SITE_CONFIG.contact` in `src/config/siteConfig.ts`):
  - `VITE_BUSINESS_EMAIL` (e.g. `hello@yourdomain.com`)
  - `VITE_INSTAGRAM_URL` (e.g. `https://instagram.com/yourhandle`)
  - `VITE_WHATSAPP_URL` (e.g. `https://wa.me/1XXXXXXXXXX`)
  - Unconfigured channels stay cleanly hidden so no fake details ever appear.
- **Stripe Payment Links (USD)**:
  - Direct payment links are **disabled by default** (`VITE_ENABLE_STRIPE_LINKS="false"`) so every order follows the scope-confirmation workflow first.
  - When ready to activate direct links, set `VITE_ENABLE_STRIPE_LINKS="true"` and provide `VITE_STRIPE_LINK_PHOTO_PACKAGE`, `VITE_STRIPE_LINK_BUSINESS_WEBSITE`, `VITE_STRIPE_LINK_BUSINESS_TRANSFORMATION`, and `VITE_STRIPE_LINK_MAINTENANCE`.

---

## How to Update the Interactive Portfolio

Edit **`src/config/portfolio.ts`**:
1. Place new high-resolution photos inside `src/assets/images/` (or `public/images/`).
2. Add or replace entries in `PORTFOLIO_ITEMS` with `kind: 'photo'` (for interactive Before/After comparators) or `kind: 'website'` (for Desktop + Smartphone mockups).
3. Keep demonstration items labeled `'Demonstration Sample'` or `'Concept Project'` until you add authorized client work.

---

## Connecting Google Sheets, Gmail & Future AI CRM Automation

Every inquiry submitted to `POST /api/inquiries` is validated on both client and server, stored safely in `data/leads.ndjson`, and structured with all fields ready for CRM & AI sales workflows:

```json
{
  "id": "SLV-A1B2C3D4",
  "date": "2026-12-12T15:30:00.000Z",
  "fullName": "Client Name",
  "businessName": "Business Name",
  "email": "client@business.com",
  "country": "United States",
  "industry": "Restaurant / Café / Hospitality",
  "websiteOrInstagram": "@businesshandle",
  "serviceOfInterest": "Business Transformation ($170)",
  "requestFreeSample": true,
  "projectDescription": "...",
  "estimatedBudget": "$150 – $200",
  "preferredDeadline": "Within 7 business days",
  "leadSource": "instagram / bio",
  "utm": { "utm_source": "instagram", "utm_medium": "bio", "utm_campaign": "launch" },
  "commercialStatus": "New Lead",
  "nextAction": "Review sample request and deliver 1 free enhanced photo comparison"
}
```

### Google Sheets + Gmail Apps Script Template
1. Create a Google Sheet with columns:
   `ID | Date | Name | Business | Email | Country | Industry | URL | Service | Free Sample | Budget | Deadline | Lead Source | UTM Campaign | Status | Next Action | Description`
2. Open **Extensions -> Apps Script**, paste the snippet below, and deploy as a **Web App** (`Execute as: Me`, `Who has access: Anyone`).
3. Copy the resulting `https://script.google.com/macros/s/.../exec` URL into `GOOGLE_SHEETS_WEBHOOK_URL` in your server environment variables.

```javascript
function doPost(e) {
  var lead = JSON.parse(e.postData.contents);
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  sheet.appendRow([
    lead.id,
    lead.date,
    lead.fullName,
    lead.businessName,
    lead.email,
    lead.country,
    lead.industry,
    lead.websiteOrInstagram,
    lead.serviceOfInterest,
    lead.requestFreeSample ? 'Yes' : 'No',
    lead.estimatedBudget,
    lead.preferredDeadline,
    lead.leadSource,
    lead.utm ? lead.utm.utm_campaign : '',
    lead.commercialStatus,
    lead.nextAction,
    lead.projectDescription
  ]);

  MailApp.sendEmail({
    to: Session.getActiveUser().getEmail(),
    subject: '[Solvix Lead] ' + lead.businessName + ' — ' + lead.serviceOfInterest,
    body: 'New inquiry from ' + lead.fullName + ' (' + lead.email + ')\n\n' + lead.projectDescription
  });

  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
```
