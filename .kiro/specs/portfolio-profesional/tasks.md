# Implementation Tasks

## Task List

- [x] 1 Initialize Vite + React project and configure the repository
  - [x] 1.1 Scaffold the project with `npm create vite@latest . -- --template react` inside the workspace root
    _Requirements: 1.1_
  - [x] 1.2 Remove Vite boilerplate files (`src/App.css`, `src/assets/react.svg`, default `index.css` content, boilerplate JSX in `App.jsx`)
    _Requirements: 1.1_
  - [x] 1.3 Create the full directory structure: `src/assets/images`, `src/assets/icons`, `src/assets/cv`, `src/components`, `src/sections`, `src/data`, `src/styles`, `src/hooks`
    _Requirements: 1.3_
  - [x] 1.4 Add placeholder files `src/assets/cv/.gitkeep` and `src/assets/images/.gitkeep` so the directories are tracked by git
    _Requirements: 1.3_
  - [x] 1.5 Update `README.md` with project description, local dev instructions, environment variable documentation, and AWS Amplify deployment notes
    _Requirements: 15.3_

- [x] 2 Implement the design system foundation
  - [x] 2.1 Create `src/styles/variables.css` with all CSS custom properties: color tokens, font families, typographic scale, spacing scale, border radii, shadows, transitions, and layout constants
    _Requirements: 1.2, 2.1, 2.2, 2.3, 2.4, 2.5_
  - [x] 2.2 Create `src/styles/global.css` importing `variables.css`, resetting margins/paddings, setting `box-sizing: border-box`, applying base font and background color to `body`, defining the scroll-reveal `.section-animate` / `.visible` classes, the `prefers-reduced-motion` override, and the global `:focus-visible` outline style
    _Requirements: 2.6, 13.4_
  - [x] 2.3 Update `index.html` to add `<link>` tags for Space Grotesk and Inter from Google Fonts, set a descriptive `<title>`, and add `<meta name="description">` and `<meta name="viewport">`
    _Requirements: 1.5, 13.1_
  - [x] 2.4 Update `src/main.jsx` to import `src/styles/global.css` and render `<App />`
    _Requirements: 1.2_

- [x] 3 Build shared utility hooks
  - [x] 3.1 Implement `src/hooks/useIntersectionObserver.js`: accept a `ref` and options object, instantiate `IntersectionObserver`, return `isVisible` boolean, and disconnect on cleanup
    _Requirements: 2.6_
  - [x] 3.2 Implement `src/hooks/useScrollSpy.js`: accept `sectionIds[]` and `offset`, listen to `window` scroll events, compute `activeId` by comparing `offsetTop` values to `window.scrollY + offset`, and clean up the listener on unmount
    _Requirements: 3.4_

- [x] 4 Build shared UI components

  - [x] 4.1 Implement `SectionTitle` component (`src/components/SectionTitle/SectionTitle.jsx` + `.module.css`): render an `h2` with the accent underline `<span>` and an optional subtitle paragraph; apply Space Grotesk, `--text-3xl`, weight 600
    _Requirements: 2.4, 2.5_

  - [x] 4.2 Implement `SkillCard` component (`src/components/SkillCard/SkillCard.jsx` + `.module.css`): pill-shaped `<span>` with surface background, accent border, accent text, and 200 ms hover transition (border-color and shadow)
    _Requirements: 2.7, 2.8, 6.2_

  - [x] 4.3 Implement `TechTag` component (`src/components/TechTag/TechTag.jsx` + `.module.css`): same pill shape as `SkillCard` but using `--color-accent-secondary` for text to distinguish project tech tags from skill tags
    _Requirements: 2.7, 8.2_

  - [x] 4.4 Implement `SocialLinks` component (`src/components/SocialLinks/SocialLinks.jsx` + `.module.css`): accept `github` and `linkedin` string props; render each as an `<a target="_blank" rel="noopener noreferrer">` wrapping an inline SVG icon; conditionally omit any link whose prop is falsy
    _Requirements: 4.4, 4.5_

  - [x] 4.5 Implement `ProjectCard` component (`src/components/ProjectCard/ProjectCard.jsx` + `.module.css`): render project image (or gradient placeholder `<div>` when `image` is null), `h3` name, description paragraph, `TechTag` row, features `<ul>`, and GitHub `<button>`; disable the button with `aria-disabled="true"` and reduced opacity when `repoUrl` is null; apply card background, border, shadow, and hover microinteraction
    _Requirements: 2.7, 2.8, 8.2, 8.3, 8.4_

- [x] 5 Build the Navbar component
  - [x] 5.1 Implement `src/components/Navbar/Navbar.jsx`: use `useScrollSpy` to track `activeId`; manage `menuOpen` and `scrolled` state; render `<header>` fixed at top with logo "FAN", `NavLinks`, CV download `<a download>`, and `HamburgerMenu`
    _Requirements: 3.1, 3.2, 3.3, 3.4_
  - [x] 5.2 Implement `src/components/Navbar/Navbar.module.css`: desktop flex row layout, backdrop-blur background when `scrolled`, active-link accent color and underline indicator, `--navbar-height: 72px`
    _Requirements: 3.1, 3.2_
  - [x] 5.3 Add mobile styles to `Navbar.module.css`: hide nav links and CV button below 768 px; show hamburger icon; slide-down panel with all links visible when `menuOpen` is true
    _Requirements: 3.5, 3.6, 3.7_
  - [x] 5.4 Add `aria-expanded`, `aria-controls`, and keyboard handler (Escape closes menu) to the hamburger toggle button
    _Requirements: 13.4_

- [x] 6 Build page Sections — Wave A (foundation content)

  - [x] 6.1 Implement `src/sections/Hero/Hero.jsx` + `Hero.module.css`: two-column CSS Grid (text left, photo right on ≥768 px); name `h1`, title `h2`, description paragraph; "Ver proyectos" and "Descargar CV" buttons; `SocialLinks`; SVG decorative layer (grid pattern + two radial gradients + circuit path); photo `<img loading="eager">` with circular frame and accent ring; apply scroll-reveal via `useIntersectionObserver`
    _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 2.6_

  - [x] 6.2 Implement `src/sections/About/About.jsx` + `About.module.css`: centered single column, max-width 760 px; `SectionTitle`; two to three descriptive paragraphs drawn verbatim from the brief; apply scroll-reveal
    _Requirements: 5.1, 5.2, 5.3, 2.6_

  - [x] 6.3 Create `src/data/skills.js` exporting the `skills` array with all five categories and every skill item listed in the design data model
    _Requirements: 1.4, 6.1, 6.3_

  - [x] 6.4 Implement `src/sections/Skills/Skills.jsx` + `Skills.module.css`: import `skills` data; render one labeled category group per entry; display `SkillCard` components in a `flex-wrap` row; apply scroll-reveal
    _Requirements: 6.1, 6.2, 6.3, 6.4, 2.6_

- [x] 7 Build page Sections — Wave B (timeline and cards)

  - [x] 7.1 Create `src/data/experience.js` exporting the `experience` array with the Sumimedical SAS entry and all six activity items from the design data model
    _Requirements: 1.4, 7.1, 7.3_

  - [x] 7.2 Implement `src/components/ExperienceCard/ExperienceCard.jsx` + `.module.css`: left accent bar, `h3` company, role and period metadata, `<ul>` of activities; surface background, shadow, hover lift
    _Requirements: 7.2, 2.7, 2.8_

  - [x] 7.3 Implement `src/sections/Experience/Experience.jsx` + `Experience.module.css`: import `experience` data; render timeline with `ExperienceCard` per entry; apply scroll-reveal
    _Requirements: 7.1, 7.2, 7.3, 7.4, 2.6_

  - [x] 7.4 Create `src/data/projects.js` exporting the `projects` array with all three project entries (MedSoftIA, Habisalud, IoT) and all fields from the design data model; set `image` and `repoUrl` to `null` as placeholders
    _Requirements: 1.4, 8.1, 8.5_

  - [x] 7.5 Implement `src/sections/Projects/Projects.jsx` + `Projects.module.css`: import `projects` data; render `auto-fit minmax(320px, 1fr)` CSS Grid of `ProjectCard` components; apply scroll-reveal
    _Requirements: 8.1, 8.5, 8.6, 2.6_

- [x] 8 Build page Sections — Wave C (education, contact, footer)

  - [x] 8.1 Implement `src/sections/Education/Education.jsx` + `Education.module.css`: three cards (UdeA Bioingeniería 2025, SENA Técnico 2026, Inglés B2); CSS Grid row, single column on mobile; apply scroll-reveal
    _Requirements: 9.1, 9.2, 9.3, 2.6_

  - [x] 8.2 Implement `src/components/ContactForm/ContactForm.jsx` + `.module.css`: manage state `{ name, email, message, errors, submitted, sending }`; validate on submit (name non-empty, email regex, message non-empty); show `<span role="alert">` error messages; show "Enviando…" on `sending`; call `emailjs.sendForm()` only when `VITE_EMAILJS_SERVICE_ID` is defined, otherwise log warning and set `submitted = true`
    _Requirements: 10.3, 10.4, 10.5_

  - [x] 8.3 Implement `src/sections/Contact/Contact.jsx` + `Contact.module.css`: two-column layout (info panel left, form right on ≥768 px); info panel shows email, location, GitHub link, conditional LinkedIn link; embed `ContactForm`; apply scroll-reveal
    _Requirements: 10.1, 10.2, 10.3, 2.6_

  - [x] 8.4 Implement `src/components/Footer/Footer.jsx` + `Footer.module.css`: centered column; professional name + specialization; nav links row; GitHub icon link; copyright notice; hover accent color on links and icons
    _Requirements: 11.1, 11.2_

- [x] 9 Compose App and wire navigation

  - [x] 9.1 Implement `src/App.jsx`: import and render all Sections in order (`Navbar`, `<main>` wrapping Hero through Contact, `Footer`); each `<section>` element has the correct `id` attribute (`inicio`, `sobre-mi`, `habilidades`, `experiencia`, `proyectos`, `educacion`, `contacto`) and `aria-labelledby` pointing to its `SectionTitle` `h2`
    _Requirements: 3.3, 13.2_

  - [x] 9.2 Add `scroll-behavior: smooth` to the `html` element in `global.css` and verify all Navbar anchor links scroll to the correct section ids
    _Requirements: 3.3_

  - [x] 9.3 Verify the Navbar "Descargar CV" button href resolves correctly as a Vite asset import; add a note in `README.md` instructing how to replace the placeholder PDF
    _Requirements: 3.2, 15.3_

- [x] 10 Apply responsive layout and accessibility polish

  - [x] 10.1 Audit every Section at all four breakpoints (≥1280 px, 1024–1279 px, 768–1023 px, <768 px) in browser DevTools; fix any multi-column layout that does not collapse to single column on mobile
    _Requirements: 12.1, 12.2_

  - [x] 10.2 Verify all interactive touch targets meet 44×44 px minimum; add `min-height` / `min-width` rules where needed
    _Requirements: 12.4_

  - [x] 10.3 Confirm all `<img>` elements have descriptive `alt` text; confirm semantic HTML structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) throughout
    _Requirements: 13.2, 13.3_

  - [x] 10.4 Verify color contrast ratios: `#E5EDF5` on `#0B1120` (≥4.5:1) and `#94A3B8` on `#0B1120` (≥4.5:1) using a contrast checker; document results
    _Requirements: 13.5_

- [ ] 11 Testing

  - [ ] 11.1 Install Vitest and React Testing Library (`npm install --save-dev vitest @testing-library/react @testing-library/jest-dom jsdom`); configure `vite.config.js` with `test: { environment: 'jsdom', setupFiles: ['./src/setupTests.js'] }`
    _Requirements: 14.3_

  - [ ] 11.2 Write unit tests for `ContactForm` validation logic: empty name rejected, invalid email rejected, empty message rejected, valid input accepted
    _Requirements: 10.5_

  - [ ] 11.3 Write unit tests for `useScrollSpy`: mock DOM `offsetTop` values; assert correct `activeId` for various scroll positions
    _Requirements: 3.4_

  - [ ] 11.4 Write smoke render tests for each Section: render with its data, assert no thrown error, assert key text node is present in the output
    _Requirements: 4.1, 5.1, 6.1, 7.1, 8.1, 9.1, 10.1, 11.1_

  - [ ] 11.5 Run `npm run build` and verify it exits 0 and produces a non-empty `dist/` directory
    _Requirements: 14.1_

- [x] 12 Deployment configuration

  - [x] 12.1 Create `amplify.yml` at the repository root with `preBuild: npm ci`, `build: npm run build`, `baseDirectory: dist`, and `node_modules` cache
    _Requirements: 15.1_

  - [x] 12.2 Create `public/_redirects` with the rule `/*  /index.html  200`
    _Requirements: 15.2_

  - [x] 12.3 Update `README.md` with Amplify deployment steps: connect GitHub repo, set build settings, configure environment variables (`VITE_EMAILJS_*`) in the Amplify console
    _Requirements: 15.3_

- [ ]* 13 Optional — EmailJS contact form integration
  - [ ]* 13.1 Install `emailjs-com` (`npm install emailjs-com`); create an EmailJS account; obtain service ID, template ID, and public key
    _Requirements: 10.4_
  - [ ]* 13.2 Add `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` to a local `.env` file (git-ignored); document the variable names in `README.md`
    _Requirements: 10.4, 15.3_
  - [ ]* 13.3 Verify end-to-end: submit the contact form locally with valid data and confirm the email is received
    _Requirements: 10.3, 10.4_

- [ ]* 14 Optional — Replace placeholder assets
  - [ ]* 14.1 Replace `src/assets/images/hero-photo.jpg` placeholder with an actual professional photograph; update `alt` text if needed
    _Requirements: 4.2_
  - [ ]* 14.2 Replace `src/assets/cv/fredy-nofuya-cv.pdf` placeholder with the actual CV file
    _Requirements: 3.2, 4.3_
  - [ ]* 14.3 Replace `null` values for `repoUrl` in `src/data/projects.js` with actual GitHub repository URLs; replace `image: null` values with real project screenshots
    _Requirements: 8.3, 8.4_
  - [ ]* 14.4 Add LinkedIn URL to `SocialLinks` props in `Hero.jsx` and to the Contact section configuration once the profile URL is available
    _Requirements: 4.4, 10.2_

---

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1"] },
    { "id": 1, "tasks": ["2"] },
    { "id": 2, "tasks": ["3", "4.1", "4.2", "4.3", "4.4"] },
    { "id": 3, "tasks": ["4.5", "5"] },
    { "id": 4, "tasks": ["6"] },
    { "id": 5, "tasks": ["7"] },
    { "id": 6, "tasks": ["8"] },
    { "id": 7, "tasks": ["9"] },
    { "id": 8, "tasks": ["10", "11"] },
    { "id": 9, "tasks": ["12"] },
    { "id": 10, "tasks": ["13", "14"] }
  ]
}
```
