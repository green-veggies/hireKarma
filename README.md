# HireKarma – Modern Dark SaaS Landing (Next.js + Tailwind + Framer Motion)

A single-page, scrollable landing page for a fictional SaaS platform called "HireKarma". Built with Next.js (App Router), Tailwind CSS, and Framer Motion. The UI follows a modern dark theme with glassmorphism accents and subtle, performant animations.

## Tech Stack
- Next.js (App Router)
- Tailwind CSS
- Framer Motion

## Getting Started

```bash
# Install dependencies
npm install

# Run the development server
npm run dev

# Build for production
npm run build
npm start
```

Open `http://localhost:3000` in your browser.

## Project Structure

```
app/
  components/
    About.js
    DashboardPreview.js
    FAQ.js
    Features.js
    Footer.js
    Hero.js
    HowItWorks.js
    Pricing.js
    Testimonials.js
  globals.css
  layout.js
  page.js
postcss.config.js
tailwind.config.js
next.config.js
package.json
```

## Design Philosophy
- Modern, premium dark UI using `bg-slate-900` and `text-slate-100` for high contrast.
- Glassmorphism on key cards using `bg-slate-800/50`, `backdrop-blur-sm`, and `border-white/10`.
- Inter font via Next.js font API for clean typography.
- Primary action color uses blue (`blue-600` hover `blue-700`).
- Subtle fade-in-up animations as sections enter the viewport using Framer Motion.
- Fully responsive with Tailwind’s `sm:/md:/lg:` utilities.

## Notes
- Smooth scrolling is enabled globally in `app/globals.css` via `html { scroll-behavior: smooth; }`.
- All images are simulated with CSS blocks; no external assets required.

## License
MIT


