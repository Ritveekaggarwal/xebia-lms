# Xebia LMS — React + Tailwind

A fully converted React + Tailwind CSS implementation of the Xebia LMS landing page.

## Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `primary` | `#6C1D5F` | Brand purple |
| `primary-deep` | `#4A1E47` | Dark purple |
| `secondary` | `#84117C` | Vibrant magenta |
| `success` | `#01AC9F` | Teal/green accent |
| `cta` | `#FF6200` | Orange CTA |
| `ink` | `#000000` | Text |
| `ink-soft` | `#5A5A5A` | Secondary text |
| `line` | `#DEDEDE` | Borders |
| `muted` | `#F5F2F4` | Light bg |
| `accent` | `#F5EAF2` | Light purple bg |

## Project Structure

```
xebia-lms/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── Icons.jsx        # All SVG icons
    │   ├── UI.jsx           # Eyebrow, Counter
    │   ├── Header.jsx
    │   ├── Footer.jsx
    │   └── DashboardMockup.jsx
    ├── pages/
    │   ├── HomePage.jsx     # Hero, Ecosystem, Categories, Why, Features, Journey, Testimonials, Stats, CTA
    │   ├── FaqPage.jsx
    │   └── ContactPage.jsx
    ├── data/
    │   └── index.js         # All data constants
    └── hooks/
        └── useInView.js     # IntersectionObserver hook
```

## Setup & Run

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Build for Production

```bash
npm run build
npm run preview
```

## Tech Stack

- **React 18** — UI framework
- **Tailwind CSS 3** — Utility-first styling
- **Vite** — Build tool
- **No Redux** — Local state with useState/useEffect only
