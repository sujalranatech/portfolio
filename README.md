# Sujal Rana — Developer Portfolio

Personal portfolio website for **Sujal Rana**, Frontend & Full Stack Developer based in Gujarat, India. Built with React, Vite, and Tailwind CSS.

**Live Site:** https://portfolio-sujal-c1f3.vercel.app/

## Sections

- **Hero** — Introduction, résumé download (`public/resume.pdf`), and quick links to selected work
- **Projects** — Filterable showcase (`All`, `Developer Tools`, `Full Stack`, `E-Commerce`) with live previews and project details
- **About** — Bio, academic & certification highlights, and core stack overview
- **Experience** — Roles at Baroda Web and It Idol Technologies
- **Skills** — Categorized toolkit across Frontend, Backend, Database & Integrations, CMS, and Cloud & Performance
- **Services** — React interfaces, backend integration, and commerce websites with inquiry prefill
- **Contact** — Inquiry form that emails Sujal through a server-side Nodemailer endpoint, plus direct email/GitHub links

## Featured Projects

| Project | Category | Stack | Live Demo |
| --- | --- | --- | --- |
| **PulseMetrics** | Developer Tools | Next.js, PostgreSQL, Prisma, PageSpeed Insights | [pulsemetrics-one.vercel.app](https://pulsemetrics-one.vercel.app/) |
| **NexoChat** | Full Stack | React.js, Node.js, Socket.io, MongoDB | [nexochat-alpha.vercel.app](https://nexochat-alpha.vercel.app/) |
| **Fashion Studio** | E-Commerce | React.js, Node.js, Express, MongoDB | [fashion-studio-gamma.vercel.app](https://fashion-studio-gamma.vercel.app/) |
| **Nivasa — Hotel Inquiries** | Full Stack | React.js, Node.js, Express, MongoDB | [stay-nest-psi-navy.vercel.app](https://stay-nest-psi-navy.vercel.app/) |

## Tech Stack

- **Framework:** React 19 + Vite 7
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** `lucide-react`, `react-icons`
- **Linting:** ESLint 9

## Project Structure

```text
public/
  images/projects/   # Live project preview screenshots
  favicon.svg
  resume.pdf
src/
  components/
    animations/      # FadeIn intersection observer wrapper
    backgrounds/     # Radial gradient background glows
    layout/          # Navbar and Footer
    sections/        # Hero, Projects, About, Experience, Skills, Services, Contact
    ui/              # ProjectCard, SectionIntro
  data/              # projects.js, services.js, work.js
  hooks/             # useScrollSpy.js
  utils/             # constants.js
  App.jsx
  index.css
  main.jsx
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## Contact email setup

The contact form sends mail from `api/contact.js` using Nodemailer and Gmail SMTP. Create a `.env.local` file from `.env.example` for local development and set `GMAIL_APP_PASSWORD` to a Gmail app password for the account in `GMAIL_USER`. The password stays on the server; do not prefix it with `VITE_` or commit it. `CONTACT_TO_EMAIL` controls the recipient and defaults to `GMAIL_USER`.

For the Vercel deployment, add the same variables in the project's Environment Variables settings and redeploy. The `/api/contact` route runs as a Vercel Function. Until the app password is provided, the form displays a direct email fallback rather than reporting a successful submission.
