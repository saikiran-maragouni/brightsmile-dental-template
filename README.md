# 🦷 BrightSmile Dental Studio — Website Template

A modern, production-ready dental clinic website template built with **Next.js 15**, **TypeScript**, and **Vanilla CSS**. Designed for dental clinics, cosmetic dentistry practices, and healthcare professionals.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-brightsmile--dental--template.vercel.app-blue?style=flat-square&logo=vercel)](https://brightsmile-dental-template.vercel.app/)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-38bdf8?style=flat-square&logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## 🌐 Live Demo

👉 **[https://brightsmile-dental-template.vercel.app/](https://brightsmile-dental-template.vercel.app/)**

---

## ✨ Features

- ⚡ **Next.js 15** with Turbopack — blazing fast builds
- 🎨 **Premium UI Design** — glassmorphism, smooth animations, micro-interactions
- 📱 **Fully Responsive** — mobile-first design across all screen sizes
- 🖼️ **Optimized Images** — Next.js `Image` component with lazy loading
- ♿ **Accessible** — semantic HTML, ARIA labels, proper heading hierarchy
- 🔍 **SEO Ready** — metadata, Open Graph, structured headings
- 📋 **Booking Form** — interactive appointment form with validation UI
- 🖼️ **Gallery Section** — tabbed Before/After + Happy Patients grid with lightbox
- 💨 **Zero external UI libraries** — custom CSS, no bloat

---

## 📸 Sections

| Section | Description |
|---------|-------------|
| **Navbar** | Sticky header with smooth scroll, mobile hamburger menu |
| **Hero** | Full-width hero with real patient photo, CTA buttons, floating stat badges |
| **Services** | 6 dental service cards with icons and hover effects |
| **Why Us** | Trust pillars, doctor quote, trust badges |
| **Testimonials** | Patient reviews with Google rating badge and star ratings |
| **Doctors** | Chief doctor profile with photo + 3 specialist team cards |
| **Gallery** | Tabbed Before & After / Happy Patients grid with lightbox |
| **Booking** | Two-column appointment booking form with time slot selection |
| **FAQ** | Accordion-style frequently asked questions |
| **Footer** | 4-column footer with links, social icons, contact info + CTA banner |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/saikiran-maragouni/brightsmile-dental-template.git

# 2. Navigate into the project
cd brightsmile-dental-template

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠️ Project Structure

```
brightsmile-dental/
├── public/
│   ├── images/
│   │   ├── doctors/          # Doctor profile photos
│   │   ├── gallery/          # Before/After & patient gallery images
│   │   └── hero/             # Hero section image
├── src/
│   ├── app/
│   │   ├── globals.css       # Global design system & CSS variables
│   │   ├── icon.png          # Favicon (auto-used by Next.js)
│   │   ├── layout.tsx        # Root layout with metadata & fonts
│   │   └── page.tsx          # Home page — assembles all sections
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx    # Sticky responsive navbar
│   │   │   └── Footer.tsx    # 4-column footer
│   │   └── sections/
│   │       ├── HeroSection.tsx
│   │       ├── ServicesSection.tsx
│   │       ├── WhyUsSection.tsx
│   │       ├── TestimonialsSection.tsx
│   │       ├── DoctorSection.tsx
│   │       ├── GallerySection.tsx
│   │       ├── BookingSection.tsx
│   │       └── FAQSection.tsx
│   └── data/
│       ├── clinic.ts         # ⭐ White-label config — update this per client
│       ├── services.ts       # Dental services data
│       ├── testimonials.ts   # Patient testimonials
│       └── faqs.ts           # FAQ data
```

---

## ⚙️ Customization — White-Label Config

All clinic-specific data is centralized in **`src/data/clinic.ts`**. Update this file to rebrand for any client:

```ts
export const clinic = {
    name: "BrightSmile Dental Studio",
    tagline: "Your Smile, Transformed.",
    subTagline: "Hyderabad's trusted cosmetic dentistry & implant specialists.",
    location: "Manikonda, Hyderabad, Telangana — 500089",
    phone: "+91 98765 43210",           // ← update
    email: "hello@brightsmile.in",      // ← update
    whatsapp: "919876543210",           // ← update
    googleMapsUrl: "https://maps.google.com", // ← update with real Maps link
    hours: "Mon – Sat: 9:00 AM – 8:00 PM",
    established: "2015",
};
```

### Replacing Images

| Image | Path | Used In |
|-------|------|---------|
| Hero photo | `public/images/hero/hero-smile.png` | Hero Section |
| Chief doctor | `public/images/doctors/dr-ravi-kumar.png` | Doctor Section |
| Before & After (1–5) | `public/images/gallery/before-after-*.png` | Gallery Section |
| Happy Patients (1–4) | `public/images/gallery/gallery-*.png` | Gallery Section |
| Favicon | `src/app/icon.png` | Browser tab |

---

## 📦 Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| [Next.js](https://nextjs.org/) | 15 | React framework + routing |
| [React](https://react.dev/) | 19 | UI library |
| [TypeScript](https://www.typescriptlang.org/) | 5 | Type safety |
| [TailwindCSS](https://tailwindcss.com/) | 4 | Utility CSS base |
| [Inter Font](https://fonts.google.com/specimen/Inter) | — | Typography (via Google Fonts) |

---

## 🏗️ Build & Deploy

```bash
# Production build
npm run build

# Start production server
npm start
```

### Deploy to Vercel (Recommended)

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project
3. Select your repository
4. Click **Deploy** — done! ✅

> This template is already live at **[https://brightsmile-dental-template.vercel.app/](https://brightsmile-dental-template.vercel.app/)**

---

## 📄 License

This project is licensed under the **MIT License** — free to use for personal and commercial projects.

---

## 🙌 Credits

Built with ❤️ as a dental clinic website template.  
Designed for agencies to white-label and deploy for their dental clients.
