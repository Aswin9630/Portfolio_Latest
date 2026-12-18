# Platinum Portfolio Redesign Plan

## Purpose and guardrails

This plan migrates the existing portfolio to the approved single-light Platinum Metallic design. It is a redesign of the current app, not a replacement app. `PORTFOLIO_CONTENT.md` and `src/data/portfolio.data.ts` remain the authority for personal content, facts and links. `DESIGN.md` is the visual specification. This plan records implementation order and dependencies.

The migration retains React, TypeScript, Vite, Tailwind CSS, existing centralized data/types, GSAP, ScrollTrigger, `@gsap/react`, Lenis, and the working contact flow. No dependency installation, Three.js, WebGL, source deletion, or content invention is authorized by this plan. Existing portrait/resume assets and prior design references remain in the repository. Project previews remain temporary until owner screenshots are provided.

### Current implementation update — Education cards

Education is presented as three Platinum framed cards, using centralized academic records and the existing 3D institution illustrations. The cards appear in a horizontal row on larger screens and stack vertically on mobile, with a decorative Platinum wire connector behind them. The scroll-pinned notebook, page-turn animation, manual page controls and Education-specific Header pin event have been removed. Skills pinning and its Header integration remain unchanged.

Implement one approved phase at a time. Keep the site functional after each phase. Build verification is required after every implementation phase; do not claim a phase complete until its listed acceptance criteria are checked. The Skills presentation remains a separate owner approval checkpoint.

## Existing baseline

- React 19, TypeScript 6, Vite 8, Tailwind CSS 4, GSAP 3 with ScrollTrigger, `@gsap/react`, Lenis, React Hook Form, Zod, EmailJS browser SDK, Sonner, Lucide React and React Icons are installed.
- Entry point: `src/main.tsx`; root composition: `src/App.tsx`; global layout/runtime: `src/components/layout/PortfolioLayout.tsx`.
- Sections currently render in this order: Header, Hero, Experience, Skills, Projects, Education, About, Contact.
- Portfolio content is centralized in `src/data/portfolio.data.ts`; shared contracts are in `src/types/portfolio.types.ts`.
- Theme initialization currently runs in `index.html`; `src/context/ThemeContext.tsx` coordinates localStorage/system preference; theme-aware styles live in `src/styles/tokens.css`, `src/index.css` and `src/styles/skills.css`.
- The Skills scene is a reversible, pinned, seven-category GSAP depth sequence. Header active navigation listens for its pin-state event.
- Contact validation and delivery live in `src/components/common/ContactForm.tsx`, `src/schemas/contact.schema.ts` and `src/services/email.service.ts`.
- Baseline `npm run build` passed during the audit. Vite reported a minified JS chunk of about 656 kB, above its 500 kB warning threshold. This is a baseline warning, not a redesign failure.
- Prior audit Git state was clean on `redesign/platinum-portfolio`; the Platinum reference directory was initially untracked. Preserve owner-provided references and do not stage/commit them as part of implementation unless separately requested.

## Approved migration decisions

1. Retain the existing app and architecture; do not scaffold a replacement.
2. Use a single Platinum light theme, while migrating `ThemeContext` and its consumers in stages rather than removing the provider immediately.
3. Preserve all approved content, URLs, repositories, portrait appearance, résumé download, navigation, contact validation, EmailJS, cooldown, duplicate-submit prevention and notifications.
4. Retain the shared Lenis/GSAP runtime and existing Skills depth infrastructure until the final Skills presentation is approved.
5. Keep temporary project previews until real owner screenshots arrive.
6. Prefer CSS, SVG, GSAP and approved transparent pre-rendered art. No new dependencies or Three.js/WebGL without separate approval.
7. Do not remove legacy assets or references during implementation. Cleanup is Phase 15 and requires approval.

## Reference inventory and authority

There are 13 inspected section-level references under `platinum_design_references/`:

| Section | Exact file(s) | Use and limitation |
|---|---|---|
| Header | `Header/Screenshot 2026-12-16 001754.png` | Narrow desktop/mobile header strip only; not a full page. |
| Hero | `Hero/Glossy Silver Software Developer Portfolio.png` | Desktop composition only. Its résumé/project buttons, location and technology pills are not approved Hero content. No separate mobile Hero image. |
| Experience | `Experience/Professional Journey Experience Timeline.png`; `Experience/Professional Journey Timeline UI.png` | Wide alternating cards and tall stacked timeline layouts. Decorative company-adjacent art is not company branding. |
| Skills | `Skills/Skills & Technical Tools Dashboard-1.png`; `Skills/Skills & Technical Tools Infographic-2.png` | Tall dashboard and wide category-card concepts. They do not depict the existing pinned animation; presentation decision remains pending. |
| Projects | `Projects/Futuristic Glass Projects Portfolio-2.png`; `Projects/Platinum Portfolio Projects Showcase-1.png` | Wide feature cards and tall stacked cards. Image/mock product screens in references are not actual owner screenshots. |
| Education | `Education/Luxury Metallic Education Timeline-1.png`; `Education/Platinum Glassmorphism Education Journey-2.png` | Tall timeline and wide three-card layout. Campus images/logos are not verified institution assets. |
| About | `About/Platinum Gold About Me Portfolio.png` | Tall editorial sequence only; no paired desktop composition. |
| Contact | `Contact/Elegant Gold Contact Page-1.png`; `Contact/Luxe Gold Get in Touch Interface-2.png` | Wide two-column and tall stacked form concepts. Keep actual form and contact behavior. |

No complete portfolio desktop or mobile board is present. The repeated pearl/silver fields, graphite type, reflective metallic edges, translucent panels and localized champagne glints inform the shared design system; exact page-wide transitions are not evidenced. Section-specific references govern their own composition. Approved content and production assets override any unsupported detail visible in generated artwork. No reference screenshot is to be used as a website background.

## Proposed design tokens and layout rules

Detailed initial CSS values and spacing recommendations are in `DESIGN.md` under **Proposed semantic design tokens** and **Spacing, widths and responsive conventions**. They are implementation starting values based on visual review, not exact sampled measurements. The key constraints are:

- Semantic light tokens for pearl page/surfaces, graphite text, silver highlights/midtones/shadows, reflective borders, restrained champagne, focus, success and error states.
- The completed Hybrid Platinum Signature Typography uses self-hosted Bodoni Moda Variable for editorial display type, Manrope Variable for body/interface text, and JetBrains Mono Variable for technical labels.
- Main content width around `76rem`, with up to `84rem` for wide showcase sections; fluid gutters and section spacing through `clamp()`.
- Desktop section block padding around `clamp(4.5rem, 7vw, 7.5rem)`; mobile around `clamp(3.75rem, 10vw, 5rem)`. Sections grow to content height.
- Reusable spacing/radius/shadow/type/animation/z-index tokens rather than repeated magic values.
- Silver/platinum remain dominant. Champagne gold is a localized highlight. Text contrast and focus indicators must not depend on reflective gradients.
- Use about 76rem content measure by default, shorter body line lengths for prose, and wider layouts only where section references support them.

## Existing file disposition

No source files are being changed by this preparation plan. The actions below apply only when their implementation phase is approved.

| Existing path | Planned treatment | Reason / dependency |
|---|---|---|
| `src/data/portfolio.data.ts` | **KEEP** | Canonical content/URLs; modify only for approved asset mapping or owner-provided content. |
| `src/types/portfolio.types.ts` | **KEEP, later simplify theme types** | Shared data contracts; theme type changes after consumer migration. |
| `src/App.tsx` | **KEEP, later refactor provider boundary** | Existing section composition and order are reusable. |
| `src/main.tsx` | **KEEP, modify only if global stylesheet/font setup changes** | Existing mount and font loading. |
| `index.html` | **MODIFY in Phase 2** | Stop saved dark/system preference from controlling initial appearance and set light metadata/color scheme. |
| `src/context/ThemeContext.tsx` | **RETAIN temporarily; refactor in Phase 2; remove only after separate approval** | Consumers still exist. Compatibility prevents a broken intermediate app. |
| `src/hooks/useThemeAsset.ts` | **MIGRATE in Phase 2/5; potentially remove after approval** | Hero currently selects the portrait through theme context. |
| `src/styles/tokens.css` | **REFACTOR in Phase 2** | Replace dual-theme tokens with semantic single-light Platinum tokens. |
| `src/index.css` | **STRUCTURALLY REFACTOR across Phases 2–13** | Contains global and most section styles, legacy colors and theme overrides. Keep shared baseline while section layouts migrate. |
| `src/styles/skills.css` | **RETAIN and later refactor in Phase 7** | Skills scene layout and pin presentation. |
| `src/components/layout/PortfolioLayout.tsx` | **KEEP** | Existing single shared motion runtime host. |
| `src/components/animations/ScrollRuntime.tsx` | **KEEP/ADAPT only if needed** | Shared Lenis/ScrollTrigger synchronization and cleanup. |
| `src/components/animations/PortfolioEntrance.tsx` | **MODIFY in Phase 5/12** | Current selectors track old Hero structure. |
| `src/hooks/useSectionReveals.ts` | **KEEP/ADAPT** | Existing scoped reveal utility. |
| `src/hooks/useSkillsDepthAnimation.ts` | **KEEP until Skills approval; then adapt only if approved** | Current pin/reverse timeline and event behavior. |
| `src/components/layout/Header.tsx` | **REFACTOR in Phase 4** | Preserve navigation and keyboard behavior; remove theme toggle; maintain Skills event coordination. |
| `src/components/common/ThemeToggle.tsx` | **KEEP during migration; consider removal only in Phase 15 after approval** | It is no longer rendered by Header, but the legacy module is retained as requested. |
| `src/components/common/AKLogo.tsx` | **KEEP, restyle** | Existing logo/home navigation behavior. |
| `src/components/common/ResumeButton.tsx` | **KEEP, restyle** | Existing native PDF download. |
| `src/components/common/Container.tsx` | **KEEP/refine width tokens** | Reusable content shell. |
| `src/components/common/SectionHeading.tsx` | **KEEP/refine** | Potential shared heading primitive; confirm section usage before expansion. |
| `src/components/common/GlassCard.tsx` | **REFACTOR** | Existing generic surface wrapper is a candidate for restrained Platinum surface tokens. |
| `src/components/common/Button.tsx` | **REFACTOR variants** | Preserve anchor/button semantics; unify metallic/quiet styles. |
| `src/components/common/GoldenWaves.tsx` | **REFACTOR to neutral/platinum ribbon or retain as SVG primitive** | Existing path geometry may be reusable; visual color is old direction. Do not delete assets. |
| `src/components/common/TechBadge.tsx` | **KEEP/refactor styling** | Icon/data contract remains useful. |
| `src/utils/iconRegistry.ts` | **KEEP, review contrast treatment** | Existing social and technology icon map. |
| `src/components/common/SocialLinks.tsx` | **KEEP/refactor styling** | Existing official destinations and link semantics. |
| `src/sections/Hero.tsx` | **STRUCTURALLY REFACTOR in Phase 5** | New layered profile card; preserve approved limited content. |
| `src/sections/Experience.tsx` | **REFACTOR composition in Phase 6** | Preserve data and reveals; new desktop/mobile timeline layout. |
| `src/components/common/ExperienceCard.tsx` | **REFACTOR** | Retain semantic entry and list behavior; update material/layout. |
| `src/sections/Skills.tsx` | **KEEP until final Skills decision; then refactor in Phase 7** | Animation and content choice require approval. |
| `src/components/common/SkillDepthLayer.tsx` | **KEEP pending Skills decision** | Reusable data-driven chapter content. |
| `src/components/common/SkillDepthBackground.tsx` | **REFACTOR only after Skills approval** | Existing rings can be adapted or replaced. |
| `src/components/common/SkillCategoryCard.tsx` | **KEEP pending final composition; potentially unused later** | Static-card option exists in source; do not remove early. |
| `src/sections/Projects.tsx` | **REFACTOR composition in Phase 8** | Existing data-driven list and reveal hook. |
| `src/components/common/ProjectCard.tsx` | **STRUCTURALLY REFACTOR** | New visual distribution while preserving metrics/features/links. |
| `src/components/common/ProjectPreviewImage.tsx` | **KEEP/refine** | Stable preview/fallback behavior; replace only when actual owner screenshots arrive. |
| `src/components/common/ProjectDestinationButtons.tsx` | **KEEP/restyle** | Preserve repository list and external link behavior. |
| `src/components/common/ProjectTechnologyStack.tsx` | **KEEP/refine** | Existing mobile collapsible behavior. |
| `src/sections/Education.tsx` | **REFACTOR in Phase 9** | Preserve all three entries; adapt timeline/grid layout. |
| `src/components/common/EducationCard.tsx` | **REFACTOR** | Keep actual education facts; remove reliance on fictive campus art. |
| `src/sections/About.tsx` | **STRUCTURALLY REFACTOR in Phase 10** | New editorial story hierarchy; prose remains complete. |
| `src/components/common/AboutPanel.tsx` | **KEEP/refactor** | Existing semantic panel suits the content. |
| `src/sections/Contact.tsx` | **REFACTOR in Phase 11** | New two-column/stacked composition and light notification prop. |
| `src/components/common/ContactForm.tsx` | **KEEP behavior; restyle only** | Form logic/accessibility must remain stable. |
| `src/schemas/contact.schema.ts` | **KEEP** | Existing Zod validation. |
| `src/services/email.service.ts` | **KEEP** | Existing EmailJS, cooldown and duplicate request behavior. |
| `src/sections/SectionPlaceholder.tsx` | **KEEP unless later source review proves obsolete** | Not a basis for new section implementation. |
| `src/assets/images/profiles/myImgWhite.png` | **KEEP/use in light Hero** | Approved existing portrait. Preserve image appearance. |
| `src/assets/images/profiles/myImgBlack.png` | **KEEP during migration; potential removal only in Phase 15 after approval** | Historical/current dark asset; no early deletion. |
| `public/resume/AswinKrishna_Resume.pdf` | **KEEP** | Required download target. |
| `design_references/**` | **KEEP unchanged** | Historical reference set; no longer the visual authority. |
| `platinum_design_references/**` | **KEEP unchanged** | Current visual reference authority. |
| Additional decorative illustration assets | **CREATE only after art-direction approval** | No such production files are present today; see asset plan below. |

## Reusable component plan

Prefer refactoring existing components over adding parallel variants:

| Existing component | Planned responsibility in Platinum system |
|---|---|
| `Container` | Consistent max width and responsive gutters via tokens. |
| `SectionHeading` | Eyebrow/title/subtitle spacing and editorial type scale where its API fits. |
| `GlassCard` | Shared translucent surface, metallic edge and restrained shadow; consider semantic variants only if actual sections need them. |
| `Button` / `ResumeButton` | Shared interaction geometry and focus/hover behavior; résumé keeps native download semantics. |
| `TechBadge` | Reusable recognizable technology icon/label treatment. |
| `ExperienceCard` / `EducationCard` / `ProjectCard` | Preserve data and semantics while refactoring each section's content layout. |
| `AboutPanel` | Reusable story panels with accessible heading hierarchy. |
| `ContactForm` | Preserve field registration, validation feedback, status and submit behavior; CSS changes only. |
| `SocialLinks` | Preserve official external destinations, accessible names and email `mailto:`. |
| `GoldenWaves` | Reuse path structure only if suitable; change presentation to a restrained silver ribbon and preserve the file until approved cleanup. |

No additional reusable component is required by the current evidence. If multiple implemented sections need the same noninteractive ribbon markup, evaluate extracting a shared SVG primitive at that time; its file path and API are deliberately unspecified until the need is confirmed. Use CSS surface pseudo-elements for reflective edges, build the layered profile treatment locally in Hero, and keep timeline connections section-specific unless real repeated behavior justifies sharing. A generic floating-object or second glass-panel abstraction is not justified yet. Do not create a component that duplicates `GlassCard` or `Button` without a distinct behavior/API.

## Decorative asset generation plan

No decorative 3D assets are currently available in `src/assets/`. These targets are derived from visible references and remain **optional art direction**, not existing production assets. Generate only after the relevant section is approved. The proposed destination for approved decorative illustrations is `src/assets/images/decorative/`; this directory does not currently exist and must not be created before asset approval. Proposed owner screenshots would go under `src/assets/images/projects/`, also not currently present. Prefer transparent WebP for rendered illustrations; retain source masters separately if supplied. Art must not fabricate company marks, school identities, or actual product screenshots.

| Section / proposed filename | Object and reference basis | Production guidance | Priority / motion |
|---|---|---|---|
| Hero — no new image required | Layered translucent profile card and reflections can be CSS/SVG around the existing portrait. | Do not generate a replacement person/portrait. | Required look can be achieved in CSS; no added asset. |
| Experience — `src/assets/images/decorative/experience-cargofirst-logistics.webp` | Generic cargo ship with containers and subtle globe, inspired by the CargoFirst reference art. No logo/text. | Transparent WebP; landscape ~3:2, master around 1400×950; cool silver/graphite with small blue detail; three-quarter view, upper-left soft key light. | Optional; slow low-distance parallax or static. |
| Experience — `src/assets/images/decorative/experience-greenmince-produce.webp` | Generic woven market basket with fresh vegetables/produce, not a Greenmince brand mark. | Transparent WebP; near-square ~1:1, master around 1100×1100; natural restrained produce colors, silver/ivory basket; front three-quarter view, soft upper-left light. | Optional; static or slight reveal. |
| Skills — `src/assets/images/decorative/skills-category-*.webp` (up to seven) | The two references show code/laptop, frontend window, server stack, database/cloud, API/payment, and test/tools objects; these are justified only if the final selected Skills design uses the illustrated category layout. | Prefer simple CSS/SVG icons and current technology icon registry first. If rendered objects are approved: transparent WebP, square ~1:1, 800–1000px master, silver surfaces with localized champagne highlights, consistent three-quarter view and lighting. | Optional and blocked on Skills presentation approval; reveal with category, no independent loops. |
| Projects — `src/assets/images/projects/techtribe-preview.webp` and `nextstay-preview.webp` (owner supplied) | Real TechTribe and NextStay UI inside CSS laptop frames; current remote previews are temporary. | Owner-provided screenshots are mandatory for authentic product mockups; optimize to WebP/AVIF without altering the captured UI. Keep aspect ratio based on actual capture. | Required for screenshot-based device presentation; no generated substitute. |
| Projects — `src/assets/images/decorative/project-device-platform.webp` | Optional generic silver laptop/platform/device ornament shown around project imagery. | Transparent WebP; landscape ~4:3, 1400×1050 master; front three-quarter product view, soft upper-left lighting. | Optional; CSS perspective/parallax only if low-cost. |
| Education — `src/assets/images/decorative/education-cap-books.webp` | Generic metallic graduation cap on stacked books; shown in both education concepts. | Transparent WebP; landscape ~5:4, 1200×960 master; silver/platinum with a very restrained warm tassel; three-quarter view, upper-left soft light. | Optional; static or reveal. |
| Education — no campus asset | Reference contains rendered campus buildings and logos, but these are unverified and could misrepresent institutions. | Do not generate school/university-specific imagery. Generic symbols already exist through Lucide. | Excluded. |
| About — `src/assets/images/decorative/about-laptop-code.webp` | Generic laptop/code object matching the About reference. Screen must not imply a real product or contain portfolio claims. | Transparent WebP; landscape 4:3, ~1300×1000 master; silver laptop, dark neutral screen with abstract code lines, three-quarter view. | Optional; subtle entrance only. |
| About — `src/assets/images/decorative/about-career-growth.webp` | Abstract rocket/ascending growth motif from the career-transition reference. | Transparent WebP or SVG if simple; portrait/square ~1:1, 1000px; chrome/platinum with limited champagne. | Optional; no continuous flight animation required. |
| About — `src/assets/images/decorative/about-target-arrow.webp` | Metallic target and arrow motif from “What Drives Me.” | Transparent WebP or SVG, square ~1:1, 1000px; silver concentric forms, restrained champagne detail. | Optional; static/reveal. |
| Contact — `src/assets/images/decorative/contact-envelope-message.webp` | Metallic open envelope/paper plane from the mobile contact reference. | Transparent WebP; landscape ~4:3, 1200×900 master; silver envelope, soft champagne edge, three-quarter angle. | Optional; small one-time reveal only. |
| Contact — no laptop required | Desktop reference has a decorative laptop; content and layout can work without it. | Prefer existing vector icon/CSS motif unless visual inspection of final layout shows a real need. | Optional, low priority. |

Asset target sizes above are recommendations, not a promise of exact final crop. Optimize transparency, dimensions and file size before bundling. Keep illustrations `aria-hidden` when decorative and never let them intercept input.

## Single-theme migration sequence

1. **Define light behavior before removing theme state.** In Phase 2 establish light root tokens and update the `index.html` pre-React initializer so saved `portfolio-theme=dark` and OS dark preference cannot set a dark first frame. Set metadata/color scheme consistently.
2. **Retain a compatibility provider.** Keep `ThemeProvider` around the app temporarily while changing its behavior safely or supplying stable light semantics. Do not remove context while callers exist.
3. **Migrate each consumer.** `Header.tsx` drops its theme-dependent state/class and rendered `ThemeToggle` in Phase 2; Phase 4 redesigns the Header composition. `Hero.tsx` uses the approved `profileImages.light` asset without altering the file; `Contact.tsx` passes the light notification theme. Search all `useTheme`, `useThemeAsset`, `Theme`, `data-theme` and theme CSS selectors.
4. **Keep data contracts during the visual migration.** `portfolio.data.ts` stays centralized. Avoid changing unrelated `Theme` types while consumers still compile against them.
5. **Remove toggle and stale theme branches only after their consumers are gone.** Remove `ThemeToggle` from Header in Phase 4, then consider its file in the cleanup phase. Remove `useThemeAsset` only after Hero no longer needs it.
6. **Remove ThemeContext and dark asset references only after a full consumer search, successful build, visual load check, and separate owner approval.** Do not delete `myImgBlack.png` as part of the initial migration.
7. **LocalStorage policy:** the old dark key must no longer affect rendering. Clearing it is not required for functional correctness; if cleanup is chosen, remove only the known `portfolio-theme` key and do so in a guarded manner. Do not clear unrelated storage.

Verification should simulate a cold load with saved `dark`, saved `light`, no key with OS dark, storage unavailable, and navigation between sections. The page must always present Platinum light mode without a flash or console error.

## Animation architecture plan

Keep one `ScrollRuntime` in `PortfolioLayout.tsx`; it remains the sole Lenis instance and GSAP ticker bridge. Use existing `useGSAP` scoping and cleanup patterns. Avoid adding another Lenis instance, free-running requestAnimationFrame, or redundant ScrollTrigger per decorative element.

| Effect | Recommended implementation | Responsive/reduced-motion behavior |
|---|---|---|
| Initial Header/Hero entrance | Adapt `PortfolioEntrance.tsx` selectors and use short opacity/transform reveals. | Skip for reduced motion; content starts visible. |
| Slow ribbon movement | SVG path + CSS transform/offset or a low-frequency GSAP transform on one shared decoration. | Static ribbon on mobile if cost/legibility warrants; always static for reduced motion. |
| Traveling glint | Restrained CSS gradient animation or one GSAP transform on a small highlight; avoid animating blur/filter. | Disable on reduced motion; avoid continuous loops on mobile. |
| Glass depth/perspective | CSS `perspective`, transform and layered pseudo-elements. | Reduce angle/depth at narrow widths and on touch; no pointer tracking required. |
| Object parallax | Optional GSAP/ScrollTrigger transform tied to existing scroll runtime. | Small amplitude on tablets; disable on mobile/reduced motion if it harms scroll/performance. |
| Skills progression | Keep current reversible scrubbed timeline and `portfolio:skills-pin-state` event infrastructure until approved. | Existing reduced-motion flow shows categories in natural order; if final composition changes, migrate Skills and Header event handling together. |
| Experience/Education reveals | Existing `useSectionReveals` with staggered opacity/translate; timeline progress only if it does not add competing pins. | One-shot/static on reduced motion; mobile cards remain readable without animation. |
| Projects reveals | Existing reveals, with optional small one-time card/device transform. | No large parallax on phones; no content hidden if GSAP does not run. |
| About storytelling | Existing scoped reveal groups, perhaps grouped by panel, avoiding per-paragraph delays that impede reading. | Content in normal flow. |
| Contact entrance | Existing heading/form reveal; keep form fields visible and operable before/without animation. | Static. |
| Section transitions | Decorative SVG ribbon behind content, not section pinning. | Reduce detail on mobile; static for reduced motion. |

Respect `prefers-reduced-motion`, ensure all content is visible without JavaScript animation, and clean up triggers/timelines on scope teardown. Avoid pinned sections beyond the already approved Skills infrastructure unless separately justified and approved.

## Section-by-section implementation plan

| Phase | Section | Existing source files | Primary visual work | Preserve/acceptance criteria |
|---|---|---|---|---|
| 4 | Header | `src/components/layout/Header.tsx`, `src/components/common/AKLogo.tsx`, `src/components/common/ResumeButton.tsx` | Translucent platinum bar, active state, mobile panel, metallic résumé control. | Nav destinations, active states, Lenis/header offsets, Escape and focus behavior, résumé download; no theme switch in final. |
| 5 | Hero | `src/sections/Hero.tsx`, `src/components/common/SocialLinks.tsx`, `src/components/animations/PortfolioEntrance.tsx`, `src/hooks/useThemeAsset.ts` | Layered portrait/profile card, silver edges and spacious editorial composition. | Approved name/title/intro/socials and untouched light portrait only; no extra Hero CTAs/location/skills/statistics. |
| 6 | Experience | `src/sections/Experience.tsx`, `src/components/common/ExperienceCard.tsx` | Desktop connected journey and stacked mobile timeline; optional approved cargo/produce art. | Exact two entries, dates, locations, summaries and contributions retained. |
| 7 | Skills | `src/sections/Skills.tsx`, `src/styles/skills.css`, `src/hooks/useSkillsDepthAnimation.ts`, `src/components/common/SkillDepthLayer.tsx`, `SkillDepthBackground.tsx`, `SkillCategoryCard.tsx`, `src/components/layout/Header.tsx` | Pending final selection between existing depth presentation and reference dashboard/cards; apply Platinum surfaces/icons after approval. | All seven categories/items; reversible animation if retained; Header pin-state behavior; reduced-motion natural flow. |
| 8 | Projects | `src/sections/Projects.tsx`, `src/components/common/ProjectCard.tsx`, `ProjectPreviewImage.tsx`, `ProjectDestinationButtons.tsx`, `ProjectTechnologyStack.tsx`, `TechBadge.tsx` | Desktop broad feature panels; mobile stacked cards; actual screenshot/device framing only when owner assets exist. | Names, descriptions, features, metrics, technology lists and repository URLs preserved; temporary preview and live-link behavior unchanged. |
| 9 | Education | `src/sections/Education.tsx`, `src/components/common/EducationCard.tsx` | Wide three-card journey and stacked mobile rail; optional generic cap/books motif. | Exact institution, qualification, location, specialization and CGPA data; no fictional campus claims. |
| 10 | About | `src/sections/About.tsx`, `src/components/common/AboutPanel.tsx` | Editorial biography plus transition/drives panels and quote, with optional abstract objects. | Complete approved prose in source order; no shortening or paraphrase. |
| 11 | Contact | `src/sections/Contact.tsx`, `src/components/common/ContactForm.tsx` | Desktop two-column and mobile stacked glass form/detail layout. | Validation, labels/errors, focus, loading, duplicate prevention, cooldown, provider success/error, email and LinkedIn remain operational. |

## Phased implementation roadmap and acceptance gates

| Phase | Scope and affected paths | Deliverable | Acceptance gate |
|---|---|---|---|
| **1. Design analysis and documentation preparation** | `AGENTS.md`, `DESIGN.md`, `REDESIGN_PLAN.md`, `platinum_design_references/**` | Inspected reference inventory, approved design rules, tokens/spacing/asset and migration plan. | Docs agree on light Platinum authority; all reference gaps and pending Skills choice are explicit; source remains unchanged. |
| **2. Single-light migration and tokens** | `index.html`, `src/context/ThemeContext.tsx`, `src/styles/tokens.css`, `src/index.css`, `src/components/layout/Header.tsx`, `src/sections/Contact.tsx`; Hero continues through its existing data and `useThemeAsset` path | Light-only first paint, semantic Platinum tokens, temporary compatibility provider, no rendered theme toggle, and light notifications. | Build passes; saved dark/OS dark cannot render dark or flash; approved light portrait is selected; consumers work; no contact/nav regression. |
| **3. Shared UI/global layout** | `src/index.css`, `src/components/common/Container.tsx`, `SectionHeading.tsx`, `GlassCard.tsx`, `Button.tsx`, `TechBadge.tsx`, `GoldenWaves.tsx` | Shared widths, spacing, surfaces, controls and neutral ribbon treatment. | Existing sections remain readable and overflow-free; common keyboard focus states visible. |
| **4. Header** | Header, logo, resume, theme toggle and nav styling | Platinum navigation and mobile menu. | Navigation, active state, keyboard behavior and résumé download verified; theme toggle absent. |
| **5. Hero** | Hero, portrait selection, social links, entrance selectors | Profile-card hero. | Only approved Hero content/portrait; all official destinations work; mobile reflow. |
| **6. Experience** | Experience section/card and any approved asset | Platinum career journey. | Both experience records and every contribution retained. |
| **7. Skills & Technical Tools** | Skills section/layers/background/CSS/hook and Header event coordination | Owner-approved final Skills presentation. | Decision documented first; all seven categories visible; pin event and reduced motion validated if applicable. |
| **8. Projects** | Projects section/card/preview/technology/repository components | Platinum project feature cards. | Data and repository links unchanged; actual screenshot status honest; no dummy destinations. |
| **9. Education** | Education section/cards and approved generic art | Platinum education composition. | All three entries and CGPA values exact; no false campus imagery. |
| **10. About** | About section/panels and approved optional art | Platinum editorial storytelling. | Complete approved prose and quote retained. |
| **11. Contact** | Contact section/form, existing schema/service untouched except necessary integration styling | Platinum contact layout. | Form validation and provider behavior preserved; no test delivery reported as production verification. |
| **12. Advanced animations and transitions** | Existing animation hooks/runtime, SVG ribbons, section decoration styles | Restrained ribbons, glints and transition motion. | One shared runtime; no duplicate RAF/Lenis; cleanup and reduced-motion checks pass. |
| **13. Responsive refinement** | All section CSS and interactions | Polished layouts across required width range. | Verify 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px; no horizontal overflow or inaccessible clipped content. |
| **14. Performance, accessibility, production verification** | Build, lint, browser/accessibility review, asset output | Production-ready verification report. | Build/lint pass; keyboard/focus, contrast, reduced-motion, form status and mobile performance checked; bundle warning assessed. |
| **15. Approved legacy cleanup** | Theme code/assets/styles and old visual rules only after prior phases | Remove only proven-unused legacy files/rules/assets. | Separate approval; complete reference/import search; no working tree content deleted without authorization; build remains passing. |

Required build verification after every implementation phase: `npm run build`. Run other checks only when approved for that phase. Do not modify source or dependencies during Phase 1 documentation work.

## Key risks and mitigations

| Risk | Impact | Mitigation / check |
|---|---|---|
| Saved dark preference controls first paint during migration | Dark flash or non-Platinum page | Coordinate `index.html`, root CSS and compatibility context; verify with stored dark and OS dark cases. |
| Removing context before migrating consumers | Runtime exception or compile failure | Keep provider; search for `useTheme`, `useThemeAsset`, `Theme` and theme attributes before any removal. |
| Skills pin and Header active state drift apart | Wrong active nav/scroll target behavior | Preserve the event contract; migrate `useSkillsDepthAnimation.ts` and `Header.tsx` together only after approval. |
| Too much glass blur/reflection | Mobile GPU cost and text contrast loss | Limit filter layers; use gradients/borders instead of large blur; validate contrast and mobile rendering. |
| Generated product/institution artwork appears factual | Misrepresentation of portfolio/company/school | Use only abstract decorative art; obtain real project screenshots; do not generate institution-specific marks/buildings. |
| Reference art contains unsupported facts or CTA content | Portfolio content becomes inaccurate | `portfolio.data.ts`/`PORTFOLIO_CONTENT.md` override reference text. No invented facts/links or Hero additions. |
| New art assets inflate bundle | Slower mobile delivery and decode | Use only approved assets, transparent WebP, measured dimensions, lazy loading below fold; compare build output. |
| Animation selectors change with markup | Hidden or broken reveals | Update selectors in same phase; content remains visible if animation setup fails; cleanup triggers. |
| Pinned scenes and Lenis affect scrolling | Trapped or difficult scroll | Preserve the approved Skills pin. Education remains in normal document flow with a responsive card timeline. |
| Legacy docs/styles conflict | Future implementation follows stale direction | Keep `AGENTS.md`, `DESIGN.md`, and this plan aligned; source changes wait for approved phases. |
| Contact redesign changes field behavior | Lost messages or false success | Keep schema/service logic stable; check all states and only display success after provider acceptance. |
| Asset cleanup removes still-used light/dark image | Broken build/portrait | Defer cleanup to Phase 15 after import search and explicit approval. |

## Functionality preservation checklist

- [ ] Navigation anchors, smooth scrolling, header offsets and active indication.
- [ ] Mobile menu expanded state, Escape close, focus entry/return and touch targets.
- [ ] Résumé downloads `AswinKrishna_Resume.pdf` from the centralized base-aware URL.
- [ ] GitHub, LinkedIn, LeetCode, NamasteDev and email links use centralized destinations.
- [ ] TechTribe frontend/backend and NextStay repository links remain labeled and external-safe.
- [ ] Project live destinations remain disabled when unavailable; no fabricated URLs.
- [ ] All seven skills categories/items, two experience entries, two projects, three education entries and full About content remain.
- [ ] Contact name/email/message validation and field-level accessible errors remain.
- [ ] EmailJS uses documented Vite variables; no credentials are logged or hardcoded.
- [ ] Duplicate submission guard, cooldown, loading state and notifications remain.
- [ ] Form resets only after provider acceptance; error paths keep user input available.
- [ ] Reduced-motion mode leaves all content visible and avoids pinned/clipped information.
- [ ] Platinum appearance remains light even with an old saved dark preference.

## Final production verification checklist

- [ ] `npm run build` succeeds after the final approved implementation.
- [ ] `npm run lint` succeeds if included in the approved verification scope.
- [ ] Desktop and mobile layouts checked at all specified widths; browser review includes overflow, short viewports and touch scrolling.
- [ ] Keyboard-only navigation, visible focus, menu controls, link names and form error/status announcements reviewed.
- [ ] Text and controls meet contrast needs on pearl/glass backgrounds; decorative glints do not cross text/focus outlines.
- [ ] Reduced-motion behavior verified for entrance, reveals, ribbons, parallax and Skills pinning.
- [ ] Contact paths checked without exposing environment values; real delivery check is performed only when expressly requested and with an appropriate destination.
- [ ] Assets are optimized and lazy-loaded where appropriate; bundle warning and mobile GPU behavior reviewed.
- [ ] Social/repository/résumé links verified against centralized approved data.
- [ ] No generated reference art, temporary preview or decorative illustration is represented as a real product, person, company logo or campus photograph.
- [ ] Final legacy cleanup is limited to separately approved, proven-unused files.
