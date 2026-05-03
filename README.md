# E-Pharma Services Rwanda — Website

A production-ready React + Tailwind CSS company website for E-Pharma Services Rwanda and the FARUMASI digital health platform.

---

## Project Structure

```
epharma/
├── public/
│   ├── favicon.svg
│   ├── farumasi-demo.mp4          ← Place your video here
│   ├── farumasi-demo-poster.jpg   ← Place your video poster here
│   ├── pharmacy-team.jpg          ← Place your pharmacy team photo here
│   └── digital-health-platform.jpg← Place your platform screenshot here
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── CredibilityStrip.jsx
│   │   ├── About.jsx
│   │   ├── TwoPillars.jsx
│   │   ├── MarketEntry.jsx
│   │   ├── Farumasi.jsx
│   │   ├── PlatformFeatures.jsx
│   │   ├── Traction.jsx
│   │   ├── WhyRwanda.jsx
│   │   ├── Impact.jsx
│   │   ├── Founder.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## Media Assets — Where to Place Them

All media files go inside the `/public/` folder:

| File | Purpose | Where to Place |
|------|---------|----------------|
| `farumasi-demo.mp4` | Hero section background video | `/public/farumasi-demo.mp4` |
| `farumasi-demo-poster.jpg` | Fallback poster for video | `/public/farumasi-demo-poster.jpg` |
| `pharmacy-team.jpg` | About section image | `/public/pharmacy-team.jpg` |
| `digital-health-platform.jpg` | FARUMASI platform image | `/public/digital-health-platform.jpg` |

### Recommended image dimensions:
- `pharmacy-team.jpg` → 1200×800px, high quality, JPG
- `digital-health-platform.jpg` → 1600×900px, landscape, JPG or PNG
- `farumasi-demo-poster.jpg` → 1920×1080px, full HD, JPG
- `farumasi-demo.mp4` → 1080p, under 10MB for fast loading, 10–15s loop

### Tips for placeholder images (if you don't have real ones yet):
- Use Unsplash for free high-quality healthcare photos:
  - Pharmacy team: https://unsplash.com/s/photos/pharmacy-team
  - Digital health: https://unsplash.com/s/photos/digital-health
- For the video, you can use a screen recording of your FARUMASI prototype.

---

## Getting Started Locally

### Prerequisites
- Node.js 18+ installed
- npm 9+ or yarn

### Steps

```bash
# 1. Navigate to the project folder
cd epharma

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

### Build for production

```bash
npm run build
```

Output goes to `/dist/` folder.

---

## Deploying to Vercel (Recommended)

### Option A — CLI

```bash
# Install Vercel CLI globally (once)
npm install -g vercel

# From the project root
vercel

# For production deployment
vercel --prod
```

Vercel auto-detects Vite React. No configuration needed.

### Option B — GitHub + Vercel Dashboard

1. Push your project to GitHub
2. Go to https://vercel.com/new
3. Import your GitHub repository
4. Framework Preset: **Vite** (auto-detected)
5. Click **Deploy**

Vercel handles everything automatically. Your site will be live on a `.vercel.app` URL.

---

## Deploying to Netlify

### Option A — CLI

```bash
# Install Netlify CLI globally (once)
npm install -g netlify-cli

# Build the project first
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

### Option B — GitHub + Netlify Dashboard

1. Push your project to GitHub
2. Go to https://app.netlify.com
3. Click **Add new site → Import from Git**
4. Connect your GitHub repository
5. Set:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click **Deploy site**

### Netlify _redirects (important for SPA routing)

Create this file at `/public/_redirects`:

```
/*    /index.html   200
```

This ensures React routing works correctly on Netlify.

---

## Custom Domain Setup

After deployment on either Vercel or Netlify:
1. Go to your site's domain settings
2. Add your custom domain (e.g., `epharmaf Rwanda.com` or `farumasi.rw`)
3. Update DNS records as instructed
4. SSL is automatic on both platforms

---

## Pre-Publish Checklist

Before going live, replace or verify each of these:

### Media Assets
- [ ] Add `farumasi-demo.mp4` to `/public/` (hero background video)
- [ ] Add `farumasi-demo-poster.jpg` to `/public/` (video fallback image)
- [ ] Add `pharmacy-team.jpg` to `/public/` (used in About section)
- [ ] Add `digital-health-platform.jpg` to `/public/` (used in FARUMASI section)

### Content Review
- [ ] Review all traction claims — ensure they reflect your current status accurately
- [ ] Confirm OMC Group wording: currently says "contract-stage discussions" ✓
- [ ] Confirm Carbamide Forte wording: currently says "active discussions" ✓
- [ ] Review founder bio and update if anything has changed
- [ ] Verify both email addresses are correct and actively monitored
- [ ] Test the contact form and check that submission behaviour is appropriate (connect to a real backend like Formspree or EmailJS if needed)

### Technical
- [ ] Test on mobile (iPhone and Android)
- [ ] Test on tablet
- [ ] Test on Safari, Chrome, and Firefox
- [ ] Verify the hero video autoplays and loops correctly (check mobile — autoplay requires `muted`)
- [ ] Add Google Analytics or other analytics if desired (add script to `index.html`)
- [ ] Update meta OG image in `index.html` with a real social preview image
- [ ] Add `_redirects` file in `/public/` if deploying to Netlify

### Branding
- [ ] Replace "EN" initials in Founder section with a real photo if available
- [ ] Update `favicon.svg` with your actual logo if available

---

## Adding a Real Contact Form Backend

The current contact form shows a success state but does not actually send emails. To connect it to a real backend:

### Option A — Formspree (easiest, free tier)
1. Sign up at https://formspree.io
2. Create a new form and get your endpoint URL
3. In `src/components/Contact.jsx`, update `handleSubmit`:

```jsx
const handleSubmit = async (e) => {
  e.preventDefault()
  setLoading(true)
  const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form),
  })
  setLoading(false)
  if (res.ok) setSubmitted(true)
}
```

### Option B — EmailJS (free tier, no backend)
1. Sign up at https://www.emailjs.com
2. Follow their React integration guide
3. Replace the setTimeout in handleSubmit with EmailJS send function

---

## Tech Stack

- **React 18** — Component framework
- **Vite 5** — Build tool and dev server
- **Tailwind CSS 3** — Utility-first styling
- **Lucide React** — Icon library
- **Google Fonts** — Playfair Display + DM Sans

---

## Notes

- The website is fully static — no backend required
- All data is hardcoded in components for easy editing
- To update traction, edit `src/components/Traction.jsx`
- To update services, edit `src/components/MarketEntry.jsx`
- To update platform features, edit `src/components/PlatformFeatures.jsx`

---

© 2026 E-Pharma Services Rwanda
