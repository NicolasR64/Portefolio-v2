# Nicolas Ravaux — Portfolio v2

My personal portfolio, built from scratch with React and TypeScript.

**🔗 [my website](https://nicolasravaux.be)**

![Portfolio preview](src/assets/img/portfolio-v2.webp)

## About this project

I'm a software developer with 3 years of experience on business applications: a financial ERP used by more than 10,000 people, REST APIs and the Microsoft Power Platform. This site presents my experience, projects and skills. I also used it to practise modern front-end development with React and TypeScript.

It replaces my [first portfolio](https://github.com/NicolasR64/Portefolio) (2022). That one was an exercise in rebuilding an existing site from its visual appearance. This one was designed entirely by me.

## Features

- **Liquid hero**: moving the pointer turns the interface into the code behind it, on a `<canvas>`
- **Intro loader** and **smooth scrolling** with Lenis
- **Proportional layout**: everything is in `rem` and the root font size scales with the viewport
- **Scroll-triggered reveal animations** using a custom `useReveal` hook built on `IntersectionObserver`
- **Full-screen menu and contact form** built on the native `<dialog>` element. They close with Escape and lock scrolling while open. The form opens the visitor's email app
- **Filterable skills section** whose height animates smoothly between categories, using `ResizeObserver`
- **Statistics that count up** with the scroll position
- **Back-to-top button** that only appears after the hero

## Accessibility and performance

- Respects `prefers-reduced-motion`: animations are disabled for users who ask for less motion
- Keyboard-friendly navigation: real buttons, a skip link, and hidden elements removed from the tab order
- Lazy-loaded images. Animated previews are served as WebP: 2 MB instead of 37 MB of GIFs
- Self-hosted variable font (Onest)

## Tech stack

| | |
|---|---|
| Framework | React 19 + TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS v4 (`@theme` tokens) |
| Smooth scrolling | Lenis |
| Linting | Oxlint |

## Project structure

```
src/
├── components/   # Page sections (Hero, About, Experience, Projects, Skills, Contact…) and shared UI
├── hooks/        # useReveal, useInView
├── assets/img/   # Logos and project previews
├── scroll.ts     # Lenis instance and scroll lock for dialogs
├── cv.ts         # All content: experiences, projects, skills, contact links
├── type.ts       # TypeScript types for the content
└── index.css     # Theme tokens, adaptive grid, animations
```

All the content lives in `cv.ts`. Adding a project or a skill only means adding an entry there.

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build for production
npm run lint     # run Oxlint
```

## Contact

- 📫 nicolasravaux64@gmail.com
- 💼 [LinkedIn](https://www.linkedin.com/in/nicolas-ravaux-232114290/)
- 🐙 [GitHub](https://github.com/NicolasR64)
