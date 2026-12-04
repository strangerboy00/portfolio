# Rajkumar Bagariya — Personal Portfolio

Minimalist editorial portfolio for **Rajkumar Bagariya** (B.Tech Artificial Intelligence & Data Science, JECRC Foundation), built with **React + TypeScript + Vite** and deployed on **Vercel**.

Live site: https://rajkumar-bagariya-portfolio.vercel.app

## Project Structure

```text
src/
├── assets/                 # Monochrome portrait asset
├── components/
│   ├── diagrams/           # Custom SVG ML/data pipeline schematics
│   ├── doodles/            # Interactive GPU cat, hairline bug, and ink strokes
│   ├── icons/              # Custom SVG social icons
│   └── sheets/             # Native <dialog> full-screen sheets (projects, desk, resume, docs, contact)
├── data/                   # Single-source portfolio content & links
├── hooks/                  # Reusable native modal <dialog> hook
├── styles/                 # Core editorial layout CSS & doodle animation CSS
├── App.tsx                 # Main portfolio page & inverted footer
└── main.tsx                # Application entry point
```

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

```bash
npx vercel --prod
```
