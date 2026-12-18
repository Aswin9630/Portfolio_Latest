# Portfolio development instructions

## Goal and source of truth

Continue the existing React, TypeScript, Vite and Tailwind CSS portfolio; do not create a new application. The approved Platinum visual references are in `platinum_design_references/`; see `DESIGN.md` for the visually inspected inventory, composition notes and known gaps. The required section order is Header, Hero, Experience, Skills & Technical Tools, Projects, Education, About, Contact. Treat each section's dedicated references as authority for that section's composition only. Use full-portfolio boards for overall rhythm only when supplied. Reference artwork never overrides approved content, real assets, functionality or accessibility requirements.

Use `PORTFOLIO_CONTENT.md` as the approved content source. Keep all portfolio content in `src/data/portfolio.data.ts`, define shared interfaces in `src/types/portfolio.types.ts`, and have section/presentation components import from the data file. Never duplicate personal facts in presentation components. Map arrays into reusable components. Do not infer facts from reference images when they conflict with approved content.

Do not render `TO_BE_PROVIDED` or `TO_BE_CONFIRMED` markers from the content document. Official social links, contact email, and project repository URLs are recorded in `PORTFOLIO_CONTENT.md` and centralized in `portfolio.data.ts`. Project preview images remain temporary until owner screenshots arrive; unavailable project live URLs must use a visible disabled control with no dummy destination. Never invent personal information, achievements, permanent links, or assets.

## Approved Hero content and assets

The Hero contains only Aswin Krishna, Software Developer, the short introduction from `PORTFOLIO_CONTENT.md`, GitHub, LinkedIn, LeetCode, NamasteDev and email icons when their URLs are available, and the profile photograph. Do not add Hero CTAs, résumé buttons, statistics, or lengthy descriptions. The résumé action belongs in Header.

Use `src/assets/images/profiles/myImgWhite.png` for the single light Hero. Import it as a static Vite asset and preserve its appearance, aspect ratio and transparency. Keep `myImgBlack.png` in the repository during migration; do not delete it without Phase 15 approval. If the approved light portrait is absent, report that fact; do not substitute a reference-board portrait or silently rename another file. The résumé is `public/resume/AswinKrishna_Resume.pdf`, served at `/resume/AswinKrishna_Resume.pdf`.

## Architecture and implementation

- Migrate the existing application to a single Platinum light theme while retaining its current React component architecture.
- Do not immediately remove `ThemeContext` or its consumers. Migrate theme-dependent components and startup initialization in a coordinated sequence; keep the app consistently light during the transition and prevent a saved dark preference from flashing at startup. Remove theme infrastructure only after a repository-wide consumer check and approval.
- Use semantic CSS custom properties for the design system; Tailwind CSS v4 is available for utilities and custom CSS for detailed reference styling.
- Use the Hybrid Platinum Signature Typography system: Bodoni Moda Variable for editorial display headings and quotes, Manrope Variable for navigation/body/cards/forms, and JetBrains Mono Variable for compact technical labels. Font files are local Latin WOFF2 assets configured in `src/styles/fonts.css`; typography tokens and shared text styles live in `src/styles/tokens.css` and `src/styles/typography.css`. Keep metallic text treatments to large display text and achievement numbers; body and instructional text remain solid graphite for contrast.
- Define Platinum colors, surfaces, typography, spacing, radii and layering as semantic shared tokens. Keep section spacing consistent while allowing each section to grow naturally with its content.
- Retain GSAP, ScrollTrigger, `@gsap/react` and Lenis for motion/scroll behavior. Respect reduced-motion preferences. Preserve the existing Skills depth-animation infrastructure until the final Skills presentation is separately reviewed and approved; coordinate any later change with Header active-navigation behavior.
- Education uses three centralized-data Platinum cards with the approved 3D institution artwork. Cards sit horizontally on larger screens and vertically on mobile, connected by decorative metallic wire lines. Keep the original academic facts and readable normal document flow; there is no Education-specific pin or page-turn runtime.
- Use React Hook Form, Zod, and the installed EmailJS browser package for the contact form. Never hardcode credentials; read documented Vite environment variables and show graceful states.
- Use Lucide React and React Icons where useful. Share icon registries when appropriate.
- Social icons use the official URLs from `portfolio.data.ts`; external links open with `target="_blank"` and `rel="noopener noreferrer"`, while email uses `mailto:`. Project repository lists are data-driven and may contain multiple labeled repositories. Temporary project preview URLs must use a stable aspect-ratio container and a visual fallback; unavailable live project destinations remain visible as disabled buttons and must not navigate.
- Résumé controls reuse `ResumeButton`, use the base-aware public PDF URL from centralized data, and download `AswinKrishna_Resume.pdf` with a native anchor `download` attribute. Do not open the résumé in a new tab.
- EmailJS credentials are configured through `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` in the ignored root `.env`; never read credentials into logs or commit them. Only show delivery success after the EmailJS SDK accepts the request. Reset the contact form only after success. See `EMAILJS_SETUP.md` for local configuration, client-side spam-control limits, and the provider CAPTCHA setup.
- Keep components reusable and data-driven. Prefer responsive reflow over separate desktop/mobile component trees; only use distinct interaction structures where necessary.
- Preserve semantic HTML, keyboard access, visible focus, readable contrast on glass surfaces and reduced-motion behavior. Keep decoration from obscuring content or intercepting interaction.
- After each approved implementation phase, run `npm run build`, report its result and keep the application functional before moving to the next phase.
- Keep the folder structure modular: assets, components/layout, components/common, components/animations, sections, data, types, context, hooks, services, schemas, styles, and utils. Create files only when they have a concrete purpose.

## Restrictions

- Do not install additional dependencies without approval. Retain the existing stack and approved packages, including `lucide-react`, `react-icons`, `@gsap/react`, `@hookform/resolvers`, `sonner`, `clsx`, and `tailwind-merge`. Do not install test libraries or create automated tests.
- Do not introduce Three.js or WebGL without separate approval. Prefer CSS, SVG, GSAP and approved transparent pre-rendered assets for visual effects.
- Do not use Redux Toolkit, React Router, a database, or a separate backend.
- Do not use full reference screenshots as website backgrounds or modify/rename the reference images.
- Do not replace the approved Platinum visual direction with a generic portfolio template.
- Do not delete existing assets or previous references during the redesign.
- Do not delete or replace application source without explicit approval. Perform legacy cleanup only in the separately approved cleanup phase after proving each item is unused.
- Implement only the currently approved phase and section scope. Complete the foundation and stop for approval before implementing Header; after that, wait for approval before each requested next design scope.

## Reference inventory and design system

Read `DESIGN.md` alongside the images in `platinum_design_references/`. Preserve actual filenames, including spaces and inconsistent capitalization. The approved system is single light mode with pearl, soft silver and platinum surfaces; graphite typography; reflective silver edges; restrained champagne highlights; editorial display typography; translucent cards; and flowing metallic ribbon details. Platinum and silver remain dominant. Do not copy complete screenshots into the site, and do not infer portfolio facts or genuine company/institution imagery from reference artwork. See `DESIGN.md` for per-section compositions, missing full-page/mobile references, responsive observations and the pending Skills motion decision.
