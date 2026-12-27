# Shivkumar Sartape — Developer Portfolio

A modern, responsive personal portfolio website for **Shivkumar Vinayak Sartape**, Java Full Stack Developer, built with React.js, Tailwind CSS, Lucide React, and Framer Motion.

## Tech Stack

- **React.js 19** (Functional components & Hooks)
- **Vite 6** (Fast dev server & optimized production build)
- **Tailwind CSS v4** (Dark/light theme support & responsive layout)
- **Framer Motion** (Subtle scroll & entrance animations with reduced-motion support)
- **Lucide React** (Crisp, consistent icons)

## Features

- Dark-themed default aesthetic (dark navy/black canvas with electric blue & purple accents and glassmorphism cards)
- Working **Dark / Light theme toggle** persisted in `localStorage`
- Responsive navigation with mobile hamburger menu and active section indicators
- Smooth scrolling and accessible **Back-to-Top** button
- Categorized technical skills (without arbitrary proficiency percentages)
- Professional experience timeline (**QSpiders — Java Full Stack Intern**)
- Featured project showcase (**Building Management System**) with technology filtering and GitHub source link
- Academic education timeline (**B.E. Information Technology, SPPU** and **HSC**)
- Dedicated **"Exploring the Future of Technology"** section clearly distinguishing hands-on experience from current learning interests
- Working **Resume download** (`public/Shivkumar_Sartape_Resume.pdf`)
- Validated contact form with honest `mailto:` handoff (does not falsely claim server-side delivery) and copy-to-clipboard actions
- SEO metadata, Open Graph tags, semantic HTML, and keyboard-accessible focus states

## Project Structure

```text
portfolio/
├── public/
│   ├── favicon.svg
│   └── Shivkumar_Sartape_Resume.pdf
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── BackToTop.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── Skills.jsx
│   │   └── TechnologyInterests.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── hooks/
│   │   ├── useActiveSection.js
│   │   └── useTheme.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL printed by Vite (typically `http://localhost:5173`).
3. **Build for production:**
   ```bash
   npm run build
   ```
4. **Preview the production build:**
   ```bash
   npm run preview
   ```

## Updating Your Resume

Replace `public/Shivkumar_Sartape_Resume.pdf` with your own exported PDF resume using the exact same filename (or update `resumePath` in `src/data/portfolioData.js`).

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository.
4. Vercel automatically detects **Vite**:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**. Your portfolio will be live in under a minute.
