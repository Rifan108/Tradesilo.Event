# TRADESILO EVENT PLANNERS

> **We Create Moments, You Cherish Forever.**

Luxury event planning, bespoke decor, cinematic special effects (SFX), full event production, and live culinary counters serving weddings, celebrations, and events across **Karnataka & Kerala**.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router) & React 19
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 (`Cormorant Garamond`, `Manrope`, `Great Vibes` via Fontsource)
- **Animations & Motion:** GSAP (`ScrollTrigger`), Lenis smooth scroll, Framer Motion
- **Carousels & Icons:** Swiper, Lucide React
- **Forms & Delivery:** Zod validation, Next.js API Route (`/api/enquiry`) with Resend / SMTP (`nodemailer`) / Webhook support

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables (optional)

Copy `.env.example` to `.env.local` and configure an email/webhook provider for live enquiry delivery:

```bash
cp .env.example .env.local
```

Available variables in `.env.example`:

- `ENQUIRY_TO_EMAIL`
- `ENQUIRY_FROM_EMAIL`
- `RESEND_API_KEY`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`
- `ENQUIRY_WEBHOOK_URL`

### 3. Run the development server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### 4. Production build & checks

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

---

## Project Structure

```text
src/
  app/
    api/enquiry/     # Enquiry submission API route
    globals.css      # Theme tokens and utility styles
    layout.tsx       # Root metadata, viewport, and fonts
    page.tsx         # Landing page composition
  components/        # Section and UI components
  data/              # Brand info, services, gallery, and culinary menu data
  lib/               # Reveal helpers and Zod validation schemas
public/
  images/            # Brand assets, event photography, culinary visuals, and references
```

---

## Contact

- **Phone / WhatsApp:** `+91 72049 51392`
- **Email:** `tradesilo271@gmail.com`
- **Instagram:** `@trade_eves`
- **Service Regions:** Karnataka & Kerala
