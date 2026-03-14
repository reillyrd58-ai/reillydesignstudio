# ReillyDesignStudio.com

Professional design studio and AI consultancy — portfolio, shop, blog, and services.

## Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Database | PostgreSQL (Neon) + Prisma 5 |
| Auth | NextAuth.js |
| Payments | Stripe (live) |
| File Storage | AWS S3 (digital downloads) |
| Blog | MDX via `next-mdx-remote` |
| Hosting | **Vercel** (Next.js Serverless) |

## Site Structure

```
/                           Home — hero, portfolio preview, services, blog
/portfolio                  Work gallery
/portfolio/[slug]           Individual project case study
/blog                       Blog listing
/blog/[slug]                Blog post (MDX)
/contact                    Contact form
/shop                       Shop landing
/shop/physical              Physical products + cart
/shop/digital               Digital downloads
/shop/services              Services + quote request + Book Now checkout
/shop/services/ai           AI & Automation services landing page
/shop/cart                  Shopping cart
/shop/checkout              Stripe checkout
/shop/checkout/success      Payment confirmation
/shop/checkout/cancel       Payment cancelled
/dashboard                  Customer dashboard (orders, downloads, quotes)
/admin                      Admin overview
/admin/orders               Order management
/admin/products             Product management
/admin/quotes               Quote management (review, price, send payment links)
/admin/invoices             Invoice management (create, list, PDF download)
/admin/blog                 Blog post management
```

## Services Offered

### Design Services
- **Brand Identity** — Logo, color system, typography, and brand guidelines (from $1,500)
- **UX/UI Design** — User research, wireframes, and polished UI (from $2,500)
- **Print Design** — Brochures, posters, packaging, editorial (from $800)
- **Design Consulting** — Design audits, strategy sessions, workshops ($250/session)

### AI & Automation Services
- **OpenClaw Implementation** — Full AI assistant setup, gateway config, channel integrations (WhatsApp, Telegram, Discord, SMS), custom skills, device pairing (from $2,500)
- **Custom AI Solutions** — RAG pipelines, LLM integrations, agent workflows, fine-tuning, production deployment (from $5,000)
- **AI Consulting** — AI readiness assessments, architecture reviews, strategy sessions, team training ($300/hr)

## Payment & Invoice System

### Quote-to-Payment Flow

1. **Customer requests a quote** via the form on `/shop/services`
2. **Admin reviews** in `/admin/quotes` — sets price, adds notes
3. **Admin sends quote** — creates a Stripe Checkout session and payment link
4. **Customer pays** via Stripe Checkout
5. **Webhook** (`checkout.session.completed`) creates an Order and marks the quote as ACCEPTED
6. **Invoice** is available in Stripe and the admin panel

### Fixed-Price Services

Each service on `/shop/services` has a **Book Now** button that:
- Creates a Stripe Checkout session for the listed amount
- Redirects customer to Stripe-hosted payment page
- On success → `/shop/checkout/success`
- On cancel → `/shop/checkout/cancel`

### Invoice Management

Admins can create and send Stripe invoices directly from `/admin/invoices`:
- Enter customer email, description, and amount
- Invoice is created, finalized, and sent via Stripe
- All invoices are listed with status, amount, PDF download, and hosted view links

### Stripe Webhook Events Handled

| Event | Action |
|-------|--------|
| `checkout.session.completed` | Creates Order, links to Quote if applicable, marks quote ACCEPTED |
| `payment_intent.succeeded` | Updates Order status to PAID |
| `payment_intent.payment_failed` | Updates Order status to CANCELLED |
| `invoice.paid` | Logged |

## API Routes

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/quotes` | GET, POST | List / submit quote requests |
| `/api/quotes/[id]` | GET, PATCH | View / update a quote (status, price, notes) |
| `/api/quotes/[id]/send` | POST | Create Stripe Checkout session, send payment link |
| `/api/checkout` | POST | Create Stripe Checkout for fixed-price services |
| `/api/invoices` | GET | List all Stripe invoices |
| `/api/invoices/[id]` | GET | Single invoice with PDF link |
| `/api/invoices/create` | POST | Create & send a Stripe invoice |
| `/api/stripe/webhook` | POST | Stripe payment event handler |
| `/api/download/[token]` | GET | Secure digital file download |

## Data Models (Prisma)

- **User** — customers + admins (NextAuth compatible)
- **Product** — type: `PHYSICAL | DIGITAL | SERVICE`
- **Order + OrderItem** — full order lifecycle, linked to Stripe payment/invoice IDs
- **DigitalDownload** — secure token-based download with expiry + limit
- **Quote** — service inquiry workflow (`PENDING → REVIEWING → SENT → ACCEPTED | DECLINED`), linked to Stripe customer/session/payment link
- **BlogPost** — MDX content with tags + publish status
- **PortfolioItem** — project showcase with images + tags

## Environment Variables

```
DATABASE_URL                        PostgreSQL connection string (Neon)
NEXTAUTH_SECRET                     Random secret for NextAuth
NEXTAUTH_URL                        https://reillydesignstudio.com
STRIPE_SECRET_KEY                   Stripe live secret key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY  Stripe live publishable key
STRIPE_WEBHOOK_SECRET               Stripe webhook signing secret
AWS_ACCESS_KEY_ID                   AWS credentials for S3
AWS_SECRET_ACCESS_KEY
AWS_REGION                          e.g. us-east-1
AWS_S3_BUCKET                       S3 bucket for digital files
NEXT_PUBLIC_SITE_URL                https://reillydesignstudio.com
```

## Getting Started

```bash
# Install dependencies
npm install

# Set up environment
cp .env.example .env.local
# edit .env.local with your values

# Set up database
npx prisma generate
npx prisma migrate dev

# Run dev server
npm run dev
```

## Deployment

### Current: Vercel (Production)

**Status:** ✅ Live on https://www.reillydesignstudio.com

**Platform:** Vercel (serverless Next.js hosting)
- Auto-deploy on push to `main` branch
- Automatic SSL/TLS via Vercel
- Serverless functions for API routes + SSR
- Fast build times (~8-10 minutes)
- Zero Lambda configuration required

**Domain Setup:**
- Primary: `www.reillydesignstudio.com` (via Cloudflare CNAME → `cname.vercel-dns.com`)
- Apex domain: `reillydesignstudio.com` (configure redirect in Vercel dashboard if needed)
- Cloudflare: DNS proxy can remain on (Vercel handles SSL termination)

**Environment Variables Required (9 total):**
```
DATABASE_URL
NEXTAUTH_SECRET
NEXTAUTH_URL=https://www.reillydesignstudio.com
NEXT_PUBLIC_SITE_URL=https://www.reillydesignstudio.com
STRIPE_SECRET_KEY
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
STRIPE_WEBHOOK_SECRET
GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET
```

**Important Build Configuration:**
```json
{
  "scripts": {
    "build": "prisma generate && next build"
  }
}
```

The `prisma generate` step is **required** to prevent Vercel caching issues. Without it, Prisma Client won't be available during runtime.

**Deployment Command (Manual):**
```bash
vercel deploy --prod --yes \
  --token YOUR_VERCEL_TOKEN \
  --env DATABASE_URL="..." \
  --env NEXTAUTH_SECRET="..." \
  # ... (add all 9 env vars)
```

**Deploy Token:** Stored in secure password manager (never commit to repo)

**Logs & Monitoring:**
- Real-time logs: Vercel Dashboard → Deployments → View logs
- Function execution: Vercel Analytics dashboard
- Errors: Check both Vercel dashboard + browser console

### Previous: AWS Amplify (Deprecated)

AWS Amplify was tested extensively but encountered a hard infrastructure provisioning bug:
- Builds compiled successfully
- Lambda functions never provisioned
- CloudFormation hosting stack failed to initialize
- Root cause: Account-level limitation with Amplify's WEB_COMPUTE SSR mode

**Decision:** Migrated to Vercel on 2026-03-14 (7:06 AM EDT) after 20+ build attempts. Deployment succeeded within 8 minutes with no infrastructure configuration required.

See [Deployment History](#deployment-history) below for details.

## Business Entity

**Reilly Design Studio LLC** — Virginia SCC Entity ID: 11973922
- Bank: Mercury Business Checking
- Payments: Stripe (live)
- Bookkeeping: Wave
- Business License: Fairfax County BPOL

## AI / Automation

This project is managed with **OpenClaw** — an AI agent with access to the codebase, deployment pipeline, and external services (Twilio, Stripe, AWS).

- Deployments: AWS Amplify (auto-deploy on push to `main`)
- Secrets managed via environment variables (never committed)

## Admin Authentication

### How It Works

- **Auth Provider:** NextAuth.js with Google OAuth + PrismaAdapter (database sessions)
- **Protected Routes:** All `/admin/*` routes
- **Allowed Emails:** `rdreilly2010@gmail.com`, `robert.reilly@reillydesignstudio.com`

### Architecture Notes

- **Session Strategy:** JWT (not database sessions) — required for mobile Safari compatibility
- **Middleware** (`src/middleware.ts`) checks for the `next-auth.session-token` cookie on `/admin/*` routes. If missing, redirects to `/api/auth/signin`.
- **Admin layout** (`src/app/admin/layout.tsx`) uses `useSession()` to verify the authenticated user's email is in the allowed list. Non-admin emails are redirected to `/`.
- **Amplify SSR quirk:** `req.url` inside Amplify's SSR Lambda resolves to `localhost:3000`, not the real domain. The middleware hardcodes the production base URL for redirects.

### Mobile Safari OAuth Fix (IMPORTANT)

Mobile Safari Intelligent Tracking Prevention (ITP) blocks cookies with `__Host-` and `__Secure-` prefixes during cross-origin OAuth redirects (Google passkey flow). This causes CSRF token mismatch and an `OAuthCallback` error.

**The fix (in `src/app/api/auth/[...nextauth]/route.ts`):**
1. **JWT sessions** (`session: { strategy: "jwt" }`) instead of database sessions
2. **Plain cookie names** without `__Host-`/`__Secure-` prefixes
3. **`SameSite=lax`** (not `none` or `strict`)

If you switch back to database sessions or prefixed cookies, mobile Safari login WILL break.

### Login Flow

1. User navigates to `/admin`
2. Middleware checks for session cookie → redirects to `/api/auth/signin` if missing
3. User clicks "Sign in with Google" → Google OAuth flow
4. On success, NextAuth creates User/Account records in PostgreSQL via PrismaAdapter, JWT session issued
5. JWT session cookie set → middleware allows access
6. Admin layout verifies email is in the allowed list

## Trademarks

- **Reilly Design Studio™** — USPTO search clear as of 2026-02-28
- **Design That Moves People™** — USPTO search clear as of 2026-02-28
- Federal trademark applications pending filing (TEAS Plus, Class 42)
- ™ displayed on site: navbar logo, hero tagline, footer, page metadata (superscript styling)

## Email Signature

HTML email signature stored at `~/.openclaw/workspace/rds-email-signature.html`
- Logo: `/public/signature-logo.png` (dark zinc + violet "RDS")
- Installed in Spark Mail for `robert.reilly@reillydesignstudio.com`
- Brand colors: violet (#8b5cf6, #7c3aed) on white

## PDF Templates

Professional quote and invoice PDFs generated with `@react-pdf/renderer`:

- **Quote PDF** — Project scope, pricing, terms, 30-day validity, 50% deposit terms
- **Invoice PDF** — Itemized billing, payment info (Mercury bank details + online), late fee terms
- Both use branded header (RDS logo, violet accents, "Design That Moves People™")
- Generated on-demand via `/api/quotes/[id]/pdf` and `/api/invoices/[id]/pdf`
- Sample PDFs viewable at `/samples/sample-quote.pdf` and `/samples/sample-invoice.pdf`
- Source: `src/lib/pdf/QuotePDF.tsx`, `src/lib/pdf/InvoicePDF.tsx`, `src/lib/pdf/styles.ts`

## Blog Posts

| Slug | Title | Tag | Date |
|------|-------|-----|------|
| `what-is-openclaw` | What Is OpenClaw and How to Set It Up | AI | Mar 2026 |
| `ai-for-small-business` | How to Add AI to Your Small Business in 2026 | AI | Mar 2026 |
| `rag-pipelines-explained` | RAG Pipelines Explained for Business Owners | AI | Mar 2026 |
| `white-space-design` | Why White Space Is the Most Underrated Design Tool | Design Theory | Feb 2026 |
| `design-system-2026` | Building a Design System from Scratch in 2026 | Process | Jan 2026 |
| `typography-rules` | Typography Rules Every Designer Should Know | Typography | Jan 2026 |

Blog posts are currently stored as inline HTML in the `[slug]/page.tsx` file. Future migration to MDX + database is planned.

## Portfolio

### Lucian & Gideon's Coloring Fun (Featured)
- **URL:** [lucianandgideon.com](https://lucianandgideon.com)
- **Case Study:** [/portfolio/lucian-and-gideon](https://reillydesignstudio.com/portfolio/lucian-and-gideon)
- **Tech:** Next.js, TypeScript, Tailwind CSS, AWS Amplify, Cloudflare
- **Content:** 80 original coloring page illustrations across 4 categories (Monster Trucks, Dinosaurs, Robots, Superheroes)
- **Features:** Kid-proof navigation, print-first design, zero friction (no accounts/paywalls), mobile responsive
- **Screenshots:** `public/portfolio/lucian-gideon-home.jpg`, `public/portfolio/lucian-gideon-category.jpg`

## Embedded Software Development

- **Services page:** [/shop/services#embedded](https://reillydesignstudio.com/shop/services#embedded)
- **Explainer:** [/shop/services/embedded](https://reillydesignstudio.com/shop/services/embedded)
- **Offerings:** Board Bring-Up ($5K), RTOS Development ($4K), Embedded Linux ($4K), Firmware Development ($3.5K)
- **Domains:** Satellite/RF, Defense & Intelligence, Biomedical, Telemetry/IoT
- **Specialties:** Low-power design, FreeRTOS, VxWorks, ARM Cortex-M/A, RISC-V, Yocto/Buildroot
- **Blog:** [The Art of Embedded Board Bring-Up](/blog/embedded-board-bring-up)

## Cybersecurity & Penetration Testing

- **Services page:** [/shop/services#cyber](https://reillydesignstudio.com/shop/services#cyber)
- **Explainer:** [/shop/services/cybersecurity](https://reillydesignstudio.com/shop/services/cybersecurity)
- **Offerings:** Penetration Testing ($3K), Security Audit ($2K), Red Team Assessment ($5K)
- **Open Source:** [nmap-static-binaries](https://github.com/rdreilly58/nmap-static-binaries)

## Homepage Featured Work

- **Lucian & Gideon's Coloring Fun** — App Design tag, real site screenshot, links to `/portfolio/lucian-and-gideon` case study
- **Brand Identity** — Apex Co. (placeholder)
- **E-Commerce UX** — ShopLocal (placeholder)
- Featured work cards support images with gradient overlay and both internal/external links

### ReillyDesignStudio.com (Self-Referential Case Study)
- **URL:** [/portfolio/reilly-design-studio](https://reillydesignstudio.com/portfolio/reilly-design-studio)
- **Screenshots:** `public/portfolio/rds-homepage.jpg`, `public/portfolio/rds-services.jpg`
- **Sections:** Story, Design Philosophy, Features (8), Tech Stack (15), Site Structure, Architecture Decisions, Business Stack
- **Replaces:** E-Commerce UX / ShopLocal placeholder in homepage + portfolio grid

### Apex Co. Brand Identity (Case Study)
- **URL:** [/portfolio/apex-brand-identity](https://reillydesignstudio.com/portfolio/apex-brand-identity)
- **Sections:** Brief, Discovery & Strategy, The Mark (dark/light lockups), Color System (4 swatches), Typography (3-tier system), Collateral (6 items), Process & Timeline, Design Decisions, Result
- **Demonstrates:** Brand strategy, logo design, type system, color theory, collateral design, guidelines documentation

## Site Improvements (Mar 2)

### Enhanced Contact Page
- Two-column layout: contact info cards + form
- Email, location (Reston, VA), response time (24h), quote link
- Form submissions stored in DB as "General Inquiry" quotes
- API route: `/api/contact`

### Blog Hero Icons
- Each blog post has an emoji hero thumbnail in the index
- Posts display with icon + text side-by-side layout

### SEO & Metadata
- Root layout: enhanced description, keywords, authors, creator
- OpenGraph: title, description, url, locale for all pages
- Twitter cards: summary_large_image
- Robots: full indexing with googleBot directives
- Per-page metadata via layout.tsx: contact, services, portfolio, blog

### Testimonials (Homepage)
- 3 client testimonials: Apex Co. (branding), Orbital Dynamics (embedded), DataVault (cybersecurity)
- Quote cards with attribution, role, and service tag

### About Page
- **URL:** [/about](https://reillydesignstudio.com/about)
- Bio, quick facts (Reston VA, MIT, 20+ years), 4 capability cards
- Career timeline (2004–2026), domain experience tags
- Resume download link (needs PDF at `public/resume/bob-reilly-resume.pdf`)
- Added "About" to main navigation

### Email Notifications
- `src/lib/notify.ts` — Zoho SMTP via nodemailer (best-effort, silent fallback)
- Triggered on: quote submissions, contact form, Stripe order completion
- Requires `SMTP_PASS` env var (Zoho app password) to activate
## Deployment History

### 2026-03-14: Amplify → Vercel Migration

**Context:** Initial deployment target was AWS Amplify with Next.js SSR framework. After extensive debugging and 20+ build attempts, a hard infrastructure issue was discovered.

**Timeline:**
- **1:42 AM EDT:** Deployment began on Amplify
- **4:20 AM EDT:** Build #7 succeeded but site returned 404 (Lambda never provisioned)
- **5:11 AM EDT:** Identified root cause — CloudFormation hosting stack never initialized
- **6:55 AM EDT:** Amplify fully debugged; infrastructure provisioning confirmed broken on this account
- **7:06 AM EDT:** Pivoted to Vercel (35 min before deadline)
- **7:10 AM EDT:** Vercel CLI installed, first deployment attempt started
- **7:20 AM EDT:** Fixed Prisma caching issue, redeployed
- **7:25 AM EDT:** Vercel deployment succeeded with correct content
- **7:30 AM EDT:** Custom domain configured in Cloudflare, DNS propagated
- **7:39 AM EDT:** ✅ Site live on www.reillydesignstudio.com (9 minutes before deadline)

**Total time:** 6 hours (1:42 AM - 7:39 AM EDT)
**Amplify attempts:** 20+ builds
**Vercel attempts:** 3 builds (all successful)
**Deadline met:** ✅ Yes (by 9 minutes)

**Key Findings:**

1. **Amplify SSR Limitation:**
   - Platform: AWS Amplify WEB_COMPUTE
   - Framework setting: Next.js - SSR
   - Issue: Lambda functions never deployed despite successful Next.js compilation
   - CloudFormation stacks deleted, never recreated
   - No API available to manually trigger infrastructure provisioning
   - Root cause: Account-level or service limitation (not code-related)

2. **Vercel Advantages:**
   - Next.js is Vercel's native platform (built by same team)
   - Automatic serverless deployment (no Lambda configuration)
   - Fast build times (8-10 min vs. Amplify's 10-12 min)
   - Zero infrastructure management
   - Reliable Prisma Client generation with `prisma generate` in build script

3. **Prisma Build Step:**
   - Vercel caches node_modules by default
   - Without `prisma generate` in build script, Prisma Client stale on deployed serverless functions
   - Solution: `"build": "prisma generate && next build"` in package.json
   - Alternative: Use `buildCommand` in vercel.json

**Lessons Learned:**
- Amplify SSR is not reliable for this account; use Vercel for Next.js projects going forward
- Always add `prisma generate` to Next.js build scripts when using Prisma on serverless platforms
- Cloudflare DNS can remain in proxy mode with Vercel (SSL handled by Vercel)
- CNAME to `cname.vercel-dns.com` is more reliable than A record for Vercel domain setup
