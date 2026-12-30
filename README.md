# Nanthakumar Sajeevan · Portfolio

Personal portfolio site for a Software Engineering Intern. Built with **Next.js 16**, **Tailwind CSS v4** and **Motion** (Framer Motion), with dark and light themes and animations throughout.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run lint
```

## Edit the content

All text comes from one file: **`src/data/portfolio.ts`**. It holds the profile, skills, projects, education and awards. Edit it and the whole site updates.

- **Project links:** add `github: "https://..."` or `live: "https://..."` to a project and the "Source" / "Live demo" buttons appear.
- **CV download:** replace `public/Nanthakumar_Sajeevan_CV.pdf`.
- **Profile photo:** put a square image (at least 600×600) at `public/profile.jpg` (`.jpeg`, `.png` and `.webp` also work). It replaces the "NS" monogram in the hero. Restart `npm run dev`, or rebuild for production.

## Structure

```
src/
  app/            layout (fonts, SEO, theme script), page, globals.css, icon.svg
  data/           portfolio.ts – all content
  components/
    layout/       navbar, footer
    sections/     hero, about, skills, projects (+ animated previews), education, awards, contact
    ui/           reveal, spotlight card, magnetic, theme toggle, counters, tech icons, scroll extras
    providers/    theme hook + no-flash theme script, MotionConfig
```

## Notes

- **Theme:** the saved choice wins, otherwise the site follows the OS setting (dark by default). An inline script in `<head>` applies the theme before first paint, so there's no flash. Switching themes plays a circular View Transition reveal where the browser supports it.
- **Reduced motion:** animations are turned down when the visitor's OS asks for reduced motion.
- **Contact form:** opens the visitor's email app with the message pre-filled (`mailto:`), so no backend is needed.
- **Fonts:** self-hosted via `@fontsource-variable/*`. No requests go to Google Fonts.

## Deploy

Push to GitHub and import the repo at [vercel.com/new](https://vercel.com/new). No environment variables are needed. Then update the `yourwebsite.com` placeholder in the CV with the real URL.
