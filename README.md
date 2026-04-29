# Allied Industries (Nashik) — Company Website

A production-ready B2B manufacturing company website for **Allied Industries (Nashik)**, a precision engineering and CNC machining company serving global industrial clients.

---

## Project Overview

Allied Industries is a precision engineering partnership (est. 2004) based in MIDC Ambad, Nashik, Maharashtra. The site showcases their capabilities in CNC turning, 5-axis machining, VMC, VTL job work, EDM tyre mold manufacturing, and precision shaft manufacturing — with export credibility across UK, France, Canada, and USA.

**Business Details:**
- Founder: Mr. Sateesh Pol | Contact: Aniket Pol (Partner)
- Address: F36, MIDC Ambad, Nashik, Maharashtra – 422010, India
- Phone: +91 80478 51805 | Email: info@alliedindustries.net
- GST: 27AAKFA0383L1Z9 | IEC: 0304012203

---

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.x (App Router) | Framework |
| React | 19.x | UI library |
| Tailwind CSS | v4 | Utility styling (`@theme` block, no tailwind.config.js) |
| Framer Motion | 11.x | Scroll animations, page transitions |
| Swiper | 11.x | Hero slider (EffectFade + Autoplay) |
| lucide-react | 0.475+ | Icon library |
| react-icons | v5 | Additional icons (RI prefix) |
| react-countup | 6.x | Animated stat counters |
| react-intersection-observer | 9.x | Trigger counters on scroll |
| next/font/google | built-in | Inter + JetBrains Mono + Rajdhani fonts |

---

## Theme — Industrial Blue

A cinematic industrial theme using deep blue tones and smooth animations.

### Color Palette

| Variable | Hex | Usage |
|----------|-----|-------|
| `--color-primary` | `#1d4ed8` | Royal Blue — buttons, CTAs |
| `--color-primary-dark` | `#1e3a8a` | Deep Blue — headings, dark sections |
| `--color-primary-mid` | `#2563eb` | Blue-600 — hover states |
| `--color-accent` | `#0ea5e9` | Sky Blue — highlights, accent elements |
| `--color-accent-dark` | `#0284c7` | Darker Sky — hover on accent |
| `--color-navy` | `#0a1628` | Near-black navy — hero, footer, stat sections |
| `--color-steel` | `#1e293b` | Steel dark — dark card backgrounds |
| `--color-slate` | `#334155` | Slate — secondary dark text |
| `--color-muted` | `#64748b` | Muted — body text, captions |
| `--color-light` | `#f0f9ff` | Light blue — section backgrounds |
| `--color-pale` | `#eff6ff` | Pale blue — subtle backgrounds |
| `--color-border` | `#bfdbfe` | Border blue |

---

## Project Structure

```
allied-industries/
├── app/
│   ├── layout.js               # Root layout — fonts, JSON-LD, Header/Footer
│   ├── page.js                 # Home page — HeroSlider + all sections
│   ├── globals.css             # Global styles, Tailwind v4 theme, component classes
│   ├── fonts.js                # Inter, JetBrains Mono, Rajdhani font definitions
│   ├── about/page.js           # About page
│   ├── services/page.js        # Services page
│   ├── portfolio/page.js       # Portfolio page
│   ├── contact/page.js         # Contact page
│   ├── blog/page.js            # Blog listing page
│   ├── blog/[slug]/page.js     # Blog post dynamic route
│   ├── sitemap.js              # Auto-generated sitemap.xml
│   ├── robots.js               # robots.txt
│   └── not-found.js            # 404 page
│
├── components/
│   ├── layout/
│   │   ├── Header.js           # Sticky header — transparent→white on scroll, mobile drawer
│   │   ├── Footer.js           # Full footer with logo, export strip, contact
│   │   └── Logo.js             # Shared logo component — real logo from alliedindustries.net
│   │
│   ├── ui/
│   │   ├── SectionHeader.js    # Reusable section heading component
│   │   ├── AnimatedSection.js  # Framer Motion scroll-trigger wrappers (+ StaggerContainer/Item)
│   │   └── AnimatedCounter.js  # react-countup animated number counter
│   │
│   ├── home/
│   │   ├── HeroSlider.js       # Cinematic Swiper hero — YouTube video + image slides
│   │   ├── Stats.js            # Animated stat counters + material grades
│   │   ├── Capabilities.js     # Services grid with real images
│   │   ├── WhyChooseUs.js      # 6-item why-us feature grid
│   │   ├── ExportStrip.js      # Export markets + industries served
│   │   ├── FeaturedPortfolio.js # 4 featured portfolio items with image overlays
│   │   ├── VideoSection.js     # YouTube video grid with lightbox player
│   │   └── HomeCTA.js          # CTA section with contact details
│   │
│   ├── about/
│   │   ├── CompanyStory.js     # Founder story + real images + fact grid
│   │   ├── Vision.js           # Mission, vision, core values
│   │   ├── Infrastructure.js   # Machine list + quality process
│   │   └── Timeline.js         # 10-milestone company history timeline
│   │
│   ├── services/
│   │   └── ServicesList.js     # 7 services — alternating layout with real images
│   │
│   ├── portfolio/
│   │   └── PortfolioGrid.js    # Filterable portfolio grid with real product images
│   │
│   └── contact/
│       └── ContactForm.js      # Contact form + Google Maps embed
│
├── lib/
│   └── data.js                 # Single source of truth — ALL content, images, data
│
├── utils/
│   └── seoConfig.js            # SEO defaults, JSON-LD structured data
│
├── public/                     # Static assets
├── next.config.mjs             # Remote image patterns (imimg.com CDN)
├── package.json
└── postcss.config.mjs
```

---

## Key Features

### Cinematic Hero Slider
- Swiper v11 with `EffectFade` + `Autoplay` (9s delay)
- **YouTube video backgrounds** for slides 1 & 2 (real Allied Industries videos)
- **Real product images** for slides 3 & 4
- Framer Motion `AnimatePresence` for per-slide text animations
- Custom nav arrows with backdrop blur, slide counter, scroll hint

### Real Content from alliedindustries.net
- All product images from IndiaMart CDN (`*.imimg.com`)
- Real YouTube video IDs: `aTFafLIuhiQ` (tyre molds), `0whck8iNWwE` (OTR molds)
- Real logo: `https://2.imimg.com/data2/HN/PU/MY-1246724/allied-industries-logo-120x120.jpg`
- Real contact: Aniket Pol, +91 80478 51805, info@alliedindustries.net

### Animation System
- `AnimatedSection` — preset-based scroll-triggered animations (fadeUp, fadeLeft, fadeRight, scaleUp)
- `StaggerContainer` + `StaggerItem` — staggered children animations
- `AnimatedCounter` — `react-countup` triggered by `react-intersection-observer`
- All `whileInView` animations use `viewport={{ once: true }}` — fire once on scroll

### Header Behavior
- Transparent with white text over the hero
- Transitions to white background with blue text on scroll (>48px)
- Mobile drawer with `AnimatePresence` slide animation
- Real logo displayed in both header and footer

---

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Data Management

**All content lives in `lib/data.js`** — single source of truth:

- `company` — business details, contact, address, logo, social links
- `heroSlides` — 4 hero slides (2 video + 2 image) with CTAs and stat pills
- `stats` — 6 animated stat counters
- `exportMarkets` — 4 export countries with flags
- `industries` — 6 industries served
- `materials` — 5 material grades with specs
- `services` — 7 services with full descriptions, capabilities, products
- `portfolio` — 8 portfolio items with real images and specs
- `whyChooseUs` — 6 differentiators with icons and stat values
- `milestones` — 10-point company timeline (2004–2024)
- `infrastructure` — facility metrics + machine list
- `vision` — mission, vision, core values
- `videos` — 2 YouTube video entries for VideoSection
- `navLinks`, `blogPosts` — navigation and blog content

---

## SEO Setup

- **Per-page metadata** via Next.js App Router `generateMetadata` / `export const metadata`
- **JSON-LD** (Organization + LocalBusiness schema) injected in root `layout.js`
- **`sitemap.js`** — auto-generates `/sitemap.xml`
- **`robots.js`** — serves `/robots.txt`
- **Open Graph** tags on every page
- **Canonical URL** via `metadataBase`

---

## Tailwind CSS v4 Notes

This project uses **Tailwind CSS v4** syntax:

```css
/* globals.css — correct v4 syntax */
@import "tailwindcss";

@theme {
  --color-primary: #1d4ed8;
  --color-navy: #0a1628;
  /* ... */
}
```

- No `tailwind.config.js` — configuration lives in `globals.css` `@theme` block
- PostCSS plugin: `@tailwindcss/postcss` (not the old `tailwindcss` plugin)
- Custom colors automatically become Tailwind utilities (e.g., `bg-primary`, `text-navy`)

---

## Remote Images

`next.config.mjs` whitelists the IndiaMart CDN for `next/image` optimization:

```js
remotePatterns: [
  { protocol: 'https', hostname: '2.imimg.com' },
  { protocol: 'https', hostname: '3.imimg.com' },
  { protocol: 'https', hostname: '5.imimg.com' },
  { protocol: 'https', hostname: 'img.youtube.com' },
]
```
#   a l l i e d - i n d u s t r i e s  
 