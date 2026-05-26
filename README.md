# STREVON Tech Solutions — Website

> **Ignite Your Digital Presence**
> Digital agency for local businesses in Tier 2 & 3 cities, India.

---

## 🗂 Project Structure

```
strevon/
├── index.html          # Main HTML — all 5 sections
├── css/
│   └── style.css       # All styles, tokens, animations, responsive
├── js/
│   └── main.js         # Cursor, scroll effects, form, interactions
├── assets/
│   └── images/         # Add your WebP images here
│       └── hero.webp   # Hero transformation visual (add from 3D prompt)
├── vercel.json         # Vercel deployment config
└── README.md
```

---

## 🎨 Design System

| Token | Value | Use |
|-------|-------|-----|
| `--canvas` | `#08080D` | 80% of every screen |
| `--blue` | `#3B6EF0` | Structure, nav, trust signals |
| `--gold` | `#F5A623` | CTAs, highlights, moments of ignition |
| `--font-display` | Bebas Neue | All headlines |
| `--font-body` | DM Sans | All body text |
| `--font-mono` | DM Mono | Labels, tags, metadata |

---

## 🚀 Deploy to GitHub + Vercel

### Step 1 — Push to GitHub

```bash
# In your terminal, inside this folder:
git init
git add .
git commit -m "initial: STREVON site launch"

# Create repo at github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/strevon-tech-solutions.git
git branch -M main
git push -u origin main
```

### Step 2 — Deploy on Vercel

1. Go to **vercel.com** → **Add New Project**
2. Import your GitHub repo `strevon-tech-solutions`
3. Framework preset: **Other** (it's static HTML)
4. Leave all build settings as default
5. Click **Deploy**
6. Live in ~60 seconds at `strevon-tech-solutions.vercel.app`

### Step 3 — Custom Domain

1. Buy `strevon.in` or `strevontech.in` on GoDaddy / Namecheap (~₹800/yr)
2. In Vercel → Project Settings → **Domains** → Add your domain
3. Copy the DNS records Vercel gives you
4. Paste in your registrar's DNS panel
5. Live on your domain within 24 hours

---

## 📸 Adding Your Hero Image

Replace the CSS-built hero visual with a real 3D render:

1. Generate your hero using the 3D prompt (Midjourney v6 recommended)
2. Remove background with **remove.bg**
3. Convert to WebP with **Squoosh** (target: under 2MB)
4. Save as `assets/images/hero.webp`
5. In `index.html`, replace `.transform-object` div with:

```html
<img src="assets/images/hero.webp" 
     alt="Local business transforming into digital brand" 
     class="hero-img-render"
     loading="eager" />
```

6. In `css/style.css`, add:
```css
.hero-img-render {
  width: 100%;
  max-width: 560px;
  animation: hero-float 6s ease-in-out infinite;
  filter: drop-shadow(0 0 60px rgba(245,166,35,0.3));
}
```

---

## ✏️ Editing Content

All copy is in `index.html`. Key sections:

- **Hero headline**: Lines with `.hero-word` class
- **Services**: `.service-card` divs — update title, description, tag
- **Work/Results**: `.work-card` divs — update business names and stats
- **Testimonials**: `.testimonial` divs — update quotes and names
- **Contact/Footer**: Update email, phone, city

---

## 📦 Dependencies

Zero npm packages. Zero build tools. Pure HTML + CSS + JS.

External (loaded via Google Fonts CDN):
- **Bebas Neue** — display headlines
- **DM Sans** — body text
- **DM Mono** — labels and metadata

---

## ✅ Lighthouse Targets

| Metric | Target |
|--------|--------|
| Performance | 90+ |
| Accessibility | 95+ |
| Best Practices | 100 |
| SEO | 95+ |

---

*Built by STREVON Tech Solutions · Nagpur, Maharashtra*
