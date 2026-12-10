# Portfolio development instructions

## Goal and source of truth

Build a responsive React, TypeScript, and Vite portfolio that follows the approved images in `design_references/`. The required section order is Header, Hero, Experience, Skills & Technical Tools, Projects, Education, About, Contact. Treat each section's dedicated references as authority for that section only. Inspect only the relevant portion of composite boards. In Header references use the navigation bar and ignore any Hero content; in Hero references use the Hero and ignore the navigation. Apply the same rule to other section references.

Use `PORTFOLIO_CONTENT.md` as the approved content source. Keep all portfolio content in `src/data/portfolio.data.ts`, define shared interfaces in `src/types/portfolio.types.ts`, and have section/presentation components import from the data file. Never duplicate personal facts in presentation components. Map arrays into reusable components. Do not infer facts from reference images when they conflict with approved content.

Do not render `TO_BE_PROVIDED` or `TO_BE_CONFIRMED` markers from the content document. Official social links, contact email, and project repository URLs are recorded in `PORTFOLIO_CONTENT.md` and centralized in `portfolio.data.ts`. Project preview images remain temporary until owner screenshots arrive; unavailable project live URLs must use a visible disabled control with no dummy destination. Never invent personal information, achievements, permanent links, or assets.

## Approved Hero content and assets

The Hero contains only Aswin Krishna, Software Developer, the short introduction from `PORTFOLIO_CONTENT.md`, GitHub, LinkedIn, LeetCode, NamasteDev and email icons when their URLs are available, and the profile photograph. Do not add Hero CTAs, résumé buttons, statistics, or lengthy descriptions. The résumé action belongs in Header.

The approved dark and light portraits are `src/assets/images/profiles/myImgBlack.png` and `src/assets/images/profiles/myImgWhite.png`. Import them as static Vite assets, preserve their appearance, aspect ratio, and transparency, and select them by theme. If either is absent, report that fact; do not substitute a reference-board portrait or silently rename a different file. The résumé is `public/resume/AswinKrishna_Resume.pdf`, served at `/resume/AswinKrishna_Resume.pdf`.

## Architecture and implementation

- Use the same React component architecture for dark and light themes.
- Use React Context for theme state, persist an explicit preference in LocalStorage, and fall back to system theme when no preference exists. Apply `data-theme` on the root element and prevent initial theme flashing.
- Use semantic CSS custom properties for the design system; Tailwind CSS v4 is available for utilities and custom CSS for detailed reference styling.
- Use GSAP with ScrollTrigger and Lenis for motion/scroll behavior. Respect reduced-motion preferences. Prepare the animation runtime before implementing section-specific reveals or complex motion.
- Use React Hook Form, Zod, and the installed EmailJS browser package for the contact form. Never hardcode credentials; read documented Vite environment variables and show graceful states.
- Use Lucide React and React Icons where useful. Share icon registries when appropriate.
- Social icons use the official URLs from `portfolio.data.ts`; external links open with `target="_blank"` and `rel="noopener noreferrer"`, while email uses `mailto:`. Project repository lists are data-driven and may contain multiple labeled repositories. Temporary project preview URLs must use a stable aspect-ratio container and a visual fallback; unavailable live project destinations remain visible as disabled buttons and must not navigate.
- Résumé controls reuse `ResumeButton`, use the base-aware public PDF URL from centralized data, and download `AswinKrishna_Resume.pdf` with a native anchor `download` attribute. Do not open the résumé in a new tab.
- EmailJS credentials are configured through `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` in the ignored root `.env`; never read credentials into logs or commit them. Only show delivery success after the EmailJS SDK accepts the request. Reset the contact form only after success. See `EMAILJS_SETUP.md` for local configuration, client-side spam-control limits, and the provider CAPTCHA setup.
- Keep components reusable and data-driven. Prefer responsive reflow over separate desktop/mobile component trees; only use distinct interaction structures where necessary.
- Keep the folder structure modular: assets, components/layout, components/common, components/animations, sections, data, types, context, hooks, services, schemas, styles, and utils. Create files only when they have a concrete purpose.

## Restrictions

- Do not install additional dependencies without approval. The approved set includes `lucide-react`, `react-icons`, `@gsap/react`, `@hookform/resolvers`, `sonner`, `clsx`, and `tailwind-merge`; these are expected to be installed already. Do not install test libraries or create automated tests.
- Do not use Redux Toolkit, React Router, a database, or a separate backend.
- Do not use full reference screenshots as website backgrounds or modify/rename the reference images.
- Do not replace the approved visual direction with a generic portfolio template.
- Implement only the currently approved scope. Complete the foundation and stop for approval before implementing Header; after that, wait for approval before each requested next design scope.

## Reference inventory and design system

Read `DESIGN.md` alongside the image files. Preserve the actual filenames, including their inconsistent capitalization/spelling. The shared visual direction is premium black/charcoal/metallic gold in dark mode and warm ivory/champagne/gold in light mode, with serif display headings, clean sans-serif body text, rounded cards, fine metallic borders, subtle glows, and flowing gold/champagne wave details. See `DESIGN.md` for the exact per-section reference inventory and responsive observations.
