# Attar Projects - Tech Solutions & Software Engineering Platform

A modern, high-performance web platform built for **Attar Projects**, an enterprise tech solution and cloud engineering consultancy.

## 🚀 Key Features

- **Dynamic Multi-Page Navigation**:
  - **Header / Navigation**: Sticky translucent glassmorphic navbar with active route indicator, SRE status pill, and quick project proposal modal.
  - **Home Page**: Interactive hero with animated telemetry cards, KPI metrics counter, summarized About section, summarized Services cards, featured Projects preview, technology marquee, and client testimonials.
  - **About Page**: Detailed corporate history (milestones 2018–2026), mission & vision, core engineering values, leadership bios, and compliance certifications (AWS, GCP, ISO 27001, SOC 2 Type II).
  - **Services Page**: Comprehensive breakdown of 6 core tech domains (Cloud Architecture, Enterprise Software, AI & Machine Learning, DevOps & SRE, Cybersecurity, UI/UX Engineering) with search, category filtering, capabilities, and deliverables.
  - **Projects Page** (`/projects`): real client projects with category filters, each card showing a screenshot of the actual product.
  - **Project Detail** (`/projects/:id`): overview, challenge and solution, factual highlights, tech stack, key features, and an interactive gallery of every screen.
  - **Live Preview** (`/preview/:id/*`): a full-screen, clickable recreation of each project's frontend with demo data only (no backend). A floating dock links back to the case study and jumps between screens.
  - **Contact Page**: Full interactive proposal form, direct phone/email channels, 24/7 SRE telemetry status indicator, NDA request flow, and collapsible technical FAQ accordion.

- **Visual & UI Enhancements**:
  - High-tech dark aesthetic (`#040711`) with electric cyan, neon blue, and purple ambient glows.
  - Tech grid background patterns, glowing ambient light orbs, and glassmorphic panels.
  - Animated icons (`AnimatedIcon.jsx`) utilizing Lucide icons with custom pulsation, rotation, and float states.
  - Fast response times with Vite + React 18 + Tailwind CSS.

## 🛠️ Tech Stack

- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS + Custom Glassmorphism Utilities
- **Icons**: Lucide React
- **Routing**: React Router DOM (v6)

## 🗂️ Adding or Editing a Project

- Case study copy (English + Urdu) and the list of preview screens: `src/data/projects/<id>.js`, registered in `src/data/projects/index.js`.
- Preview UI: `src/preview/<id>/` (registered in `src/preview/registry.js`). Use the helpers in `src/preview/kit.jsx` (`PLink`, `PNavLink`, `usePreviewFonts`, `useDemoToast`).
- Screenshots: `public/projects/<id>/<page>.jpg` (1280×800). The first page's screenshot is the project's cover image.
- Deep links such as `/preview/<id>/dashboard` need an SPA fallback on the host. `vercel.json` and `public/_redirects` (Netlify) are included.

## 💻 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
The application will launch on `http://localhost:3000` (or the port assigned by Vite).

### 3. Production Build
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

## 📁 Directory Structure
```
attar-projects/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── components/
    │   ├── AnimatedIcon.jsx
    │   ├── ContactModal.jsx
    │   ├── Footer.jsx
    │   ├── Navbar.jsx
    │   ├── ScrollToTop.jsx
    │   ├── SectionHeading.jsx
    │   └── TechGridBackground.jsx
    ├── data/
    │   └── companyData.js
    └── pages/
        ├── AboutPage.jsx
        ├── ContactPage.jsx
        ├── HomePage.jsx
        ├── ProjectsPage.jsx
        └── ServicesPage.jsx
```

