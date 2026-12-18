# Platinum Metallic Portfolio Design Direction

## Authority and content rules

The approved visual references are in `platinum_design_references/`. Use each section's own reference as the main authority for that section's composition. The available files are concepts rather than production assets. Use them to understand layout, hierarchy, surface treatment and decorative placement; never use a complete reference image as a page or section background.

`PORTFOLIO_CONTENT.md` and `src/data/portfolio.data.ts` remain authoritative for all personal facts, prose, dates, grades, metrics, links and project details. Do not copy extra claims, calls to action, location labels, skill lists, product screenshots, company marks, or campus imagery from reference art. Keep the approved Hero content limited to the content already specified in `AGENTS.md`. Preserve the profile portrait without altering the subject. Do not invent assets, achievements or destinations.

The reference folder has 13 section-level images. It contains no full-portfolio desktop board and no full-portfolio mobile board. The Header image is a narrow composite strip showing a desktop header and a partial mobile header. No mobile-specific Hero image is supplied. Treat full-page rhythm and adjacent-section transitions as recommendations inferred from the repeated section artwork, not as verified full-portfolio layouts.

## Platinum visual system

- Support a single light appearance: pearl white, cool ivory and soft silver surfaces; reflective platinum borders and edges; graphite or near-black text; restrained champagne-gold details.
- Keep platinum and silver visually dominant. The references use bright gold glints, but avoid solid gold panels, broad gold fills, persistent gold glow and decoration that competes with content. Use warm metal mainly for fine highlights, small icon accents and occasional controls.
- Use the implemented Hybrid Platinum Signature Typography system: Bodoni Moda Variable for editorial display type, Manrope Variable for professional interface and body type, and JetBrains Mono Variable for compact technical labels.
- Use layered translucent surfaces with fine reflective borders, restrained inner highlights and soft, realistic shadows. Keep glass treatment behind content and ensure text contrast does not depend on the background being uniform.
- Flowing metallic ribbons and wire-like contours can connect section edges. Prefer lightweight CSS/SVG shapes; use GSAP only where movement materially improves the composition. Keep decoration non-interactive and hidden from assistive technology.
- Use generous, consistent content widths and section spacing. Let content determine section height; do not compress long sections to fit reference artwork.
- Reuse the same React section architecture at all widths. Reflow layouts for touch; do not treat the portrait concept boards as mandated page frames.

## Hybrid Platinum Signature Typography

Fonts are self-hosted as Latin WOFF2 variable files in `src/styles/fonts.css`; there are no external font requests. `src/styles/tokens.css` provides shared family, size, weight, line-height and tracking tokens, while `src/styles/typography.css` maps them to Tailwind CSS v4 font utilities and shared text treatments.

| Use | Family | Guidance |
| --- | --- | --- |
| Hero name, section titles, Skills category titles, About editorial headings and quote | Bodoni Moda Variable | Weight 400–700; display line height near 1.08 and heading line height near 1.2. Fluid Hero size is 40–104px; section titles are 30–60px. |
| Navigation, body copy, cards, technology labels, buttons and forms | Manrope Variable | Weight 400–800; body is 15–17px with a 1.72 line-height. Use readable graphite and avoid overly tight paragraph tracking. |
| Section eyebrows, experience periods and Skills chapter labels | JetBrains Mono Variable | Weight 400–600; small type uses restrained uppercase tracking and remains at least 11px. |
| Project metrics and Education CGPA | Manrope Variable | Extra-bold tabular numerals with the shared `text-platinum` silver/graphite gradient. |

The `text-platinum` gradient keeps all metallic stops dark enough for large text on pearl backgrounds. Use it only for display-scale titles and achievement numbers; use solid graphite for paragraphs, form instructions, small text, forced-colors mode and print. The Hero uses the existing one-shot GSAP highlight sweep on its semantic heading; its static metallic fill remains readable, and reduced-motion users see the final heading without motion. Decorative pseudo-text stays non-interactive and does not duplicate semantic content.

Display sizes use fluid `clamp()` tokens, with mobile section titles around 30–36px, card headings around 20–32px and body text around 15–17px. Technical labels use 0.12em tracking by default, with smaller, more compact tracking for long dates. Form inputs remain 16px or larger on mobile. Font loading uses `font-display: swap`; import only the Latin variable files and the Bodoni italic file required by the quote. The Skills hook refreshes measurements after `document.fonts.ready`; its category order, pinning and timeline values remain unchanged by typography updates.

## Proposed semantic design tokens

The references visually support cool pearl/ivory fields, graphite copy, silver/chrome surfaces and fine warm-metal glints. The following hex values are **implementation starting recommendations** based on visual inspection; they are not exact sampled source-color measurements. Validate contrast and tune them against the reference images in-browser before section implementation.

```css
:root {
  color-scheme: light;

  /* Reference-derived palette, expressed as initial implementation values */
  --color-page: #f2f3f7;
  --color-page-secondary: #e9ebf1;
  --color-surface: #ffffff;
  --color-surface-raised: #f8f9fc;
  --color-surface-glass: rgb(255 255 255 / 68%);
  --color-text: #171923;
  --color-text-secondary: #555d6b;
  --color-text-muted: #687080;
  --color-platinum-highlight: #ffffff;
  --color-platinum-mid: #c9cdd6;
  --color-platinum-shadow: #9299a7;
  --color-reflective-edge: rgb(255 255 255 / 94%);
  --color-border-metallic: rgb(139 146 159 / 48%);
  --color-accent-champagne: #b77c2a;
  --color-accent-champagne-soft: rgb(183 124 42 / 14%);
  --color-text-accent: #77501e;
  --color-focus: #315d91;
  --color-success: #236b4b;
  --color-error: #a63232;

  --gradient-glass: linear-gradient(145deg,
    rgb(255 255 255 / 86%), rgb(246 247 251 / 55%) 54%, rgb(224 227 234 / 44%));
  --gradient-platinum: linear-gradient(115deg,
    #ffffff 0%, #e9ebf0 22%, #ffffff 38%, #bfc4ce 53%, #fafbfe 69%, #d7dae2 84%, #ffffff 100%);
  --gradient-edge: linear-gradient(135deg,
    rgb(255 255 255 / 98%), rgb(164 170 181 / 70%) 38%, rgb(255 255 255 / 96%) 62%, rgb(188 171 146 / 44%));
  --gradient-champagne-glint: linear-gradient(90deg,
    transparent, rgb(183 124 42 / 58%), rgb(255 245 220 / 86%), transparent);
  --gradient-page: radial-gradient(ellipse at 50% 8%, #ffffff 0%, transparent 55%);

  --shadow-surface: 0 18px 44px rgb(47 53 65 / 11%), inset 0 1px rgb(255 255 255 / 92%);
  --shadow-surface-hover: 0 24px 52px rgb(47 53 65 / 15%), inset 0 1px #fff;
  --shadow-inset-edge: inset 0 1px 1px rgb(255 255 255 / 96%), inset 0 -1px 2px rgb(105 112 126 / 13%);
  --shadow-object: 0 24px 42px rgb(47 53 65 / 17%);
  --shadow-focus: 0 0 0 3px rgb(49 93 145 / 28%);

  --font-display: 'Bodoni Moda Variable', Georgia, serif;
  --font-body: 'Manrope Variable', Arial, sans-serif;
  --font-technical: 'JetBrains Mono Variable', Consolas, monospace;
  --text-body: clamp(1rem, 0.96rem + 0.14vw, 1.125rem);
  --text-section-title: clamp(2.4rem, 1.8rem + 2.1vw, 4rem);
  --text-card-title: clamp(1.4rem, 1.18rem + 0.7vw, 2rem);
  --text-eyebrow: 0.75rem;

  --content-width: 76rem;
  --content-width-wide: 84rem;
  --gutter-mobile: 1rem;
  --gutter-tablet: 1.75rem;
  --gutter-desktop: clamp(2rem, 4vw, 4rem);
  --section-space-block: clamp(4.5rem, 7vw, 7.5rem);
  --section-space-block-mobile: clamp(3.75rem, 10vw, 5rem);
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;

  --radius-control: 0.875rem;
  --radius-card: 1.5rem;
  --radius-panel: 2rem;
  --radius-pill: 999px;
  --border-hairline: 1px;
  --border-metallic: 1.5px;

  --duration-fast: 160ms;
  --duration-standard: 360ms;
  --duration-reveal: 700ms;
  --ease-standard: cubic-bezier(0.2, 0.7, 0.2, 1);
  --ease-metallic: cubic-bezier(0.22, 1, 0.36, 1);

  --z-base: 0;
  --z-decoration: 1;
  --z-content: 2;
  --z-sticky-header: 20;
  --z-mobile-menu: 30;
  --z-notifications: 50;
}
```

Champagne and focus colors must be checked against text-size-specific contrast requirements. The implementation uses `#B77C2A` as the metallic material/accent color, while accent text and links use darker `#77501E` and `#684414` values for readability; this is an intentional accessibility adjustment, not a change to the visual palette. Reflective gradients belong on borders and non-text decoration, not behind small text labels. Success/error colors are functional accessibility recommendations, not colors asserted by the visual references.

## Spacing, widths and responsive conventions

The available images are composed artwork, not a measured browser layout. These values are **implementation recommendations**, not pixel measurements from the reference files.

| Property | Recommended starting rule |
|---|---|
| Main content width | `min(100% - 2 * gutter, 76rem)`; use up to `84rem` only for wide feature compositions such as the project showcase. |
| Mobile gutters | `clamp(1rem, 4.5vw, 1.25rem)` through 430px. |
| Tablet gutters | `clamp(1.5rem, 4vw, 2.5rem)` from 768px to 1023px. |
| Desktop gutters | `clamp(2rem, 4vw, 4rem)` from 1024px upward. |
| Section block padding | Desktop `clamp(4.5rem, 7vw, 7.5rem)`; mobile `clamp(3.75rem, 10vw, 5rem)`. Long sections grow naturally. |
| Heading to content | `clamp(1.75rem, 3vw, 2.75rem)`; reduce to `1.5–2rem` on compact mobile. |
| Card internal padding | `clamp(1.25rem, 2.5vw, 2.5rem)`; at 320–390px keep at least 1rem. |
| Card-to-card gap | `clamp(1.25rem, 2.4vw, 2rem)`; timeline gap may expand to `2.5rem`. |
| Grid gap | `clamp(1rem, 2.4vw, 2rem)`; use wider gaps only when multiple columns remain readable. |
| Paragraph spacing | `0.9–1.15em`; maintain readable body line-height near `1.6–1.75`. |
| Header height | Desktop target about `4.75rem`; mobile target `4.25rem`. This is a design recommendation; reserve actual measured height for anchor offsets. |
| Hero height | Desktop `min-height: max(42rem, calc(100svh - header-height))`, capped by content rather than fixed height; mobile use natural height with generous block padding. |
| Timeline items | `clamp(2rem, 4vw, 3.5rem)` vertical separation where a central/side rail is used; collapse rail inward on mobile. |
| Contact form fields | `0.9–1.25rem` vertical gap; comfortable control height at least `3rem`; textarea remains content-appropriate. |
| Final page spacing | Contact section bottom padding of at least `5rem` desktop and `3.75rem` mobile, plus any actual footer if later approved. |
| Decorative clearance | Keep illustrations/ribbons at least `1.5rem` from text/control bounds on mobile and outside focus outlines at every width. |

Use breakpoints as composition changes rather than device labels: approximately `40rem` (small/mobile-to-wide-phone), `48rem` (tablet), `64rem` (compact desktop), and `80rem` (wide composition tuning). Check the requested widths 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels, including short viewport heights for pinned motion.

## Section implementation guidance

- **Header:** Retain AK mark, data-driven section links, active section indication, accessible mobile menu and résumé download. Remove the theme control in its approved Header phase. The reference strip is too limited to establish exact sticky/header interaction details; preserve working current behavior unless the owner approves a change.
- **Hero:** Use approved name, designation, short intro, social links and existing light portrait. Build the layered tilted profile-card look with real DOM/CSS/SVG surfaces around the portrait. No résumé/project CTA, location, skill pills, statistics or new claims in Hero.
- **Experience:** Use the wide staggered two-card journey on desktop and stacked cards on mobile as the main composition guidance. Preserve CargoFirst/Greenmince details. Decorative globe/shipping scene and produce basket are optional art; no company logo may be inferred from artwork.
- **Skills:** References support a seven-category static card/dashboard look, but the existing pinned depth animation remains intact until the final presentation is approved. Do not change category content or choose between static and animated presentation in advance. Both reference layouts can inform chip density if the scene is retained.
- **Projects:** Use wide feature cards on desktop and stacked project cards on mobile. Keep all approved features, metrics, technology stacks and repository links. The temporary preview must remain clearly temporary; reference mockups do not count as owner screenshots.
- **Education:** Present the three centralized academic records as Platinum framed cards with the approved 3D institution illustrations. Use a horizontal three-card composition on larger screens and a vertical stack on mobile, joined by a fine metallic wire connector. Keep every institution, qualification, location and CGPA readable in normal document flow.
- **About:** Use an editorial biography area followed by career-transition and motivation panels and a quote treatment. Adapt the tall reference into a spacious desktop composition. Preserve complete approved prose, even if this requires a taller section.
- **Contact:** Desktop two-column details/form and mobile stacked details/form are both supported by the references. Keep form behavior, contact email and LinkedIn destination unchanged. Maintain field labels, error/status visibility and keyboard focus above all reflective styling.

## Surface and motion limits

Build simple metallic surfaces with layered gradients, pseudo-elements and fine borders. Keep blur radii modest and reduce/disable backdrop filtering on low-width or reduced-transparency environments if needed. Do not animate large blur filters, shadows or dimensions continuously. Use transforms and opacity for movement. Ribbons should be SVG/CSS line art with low visual density; champagne glints should be short, localized and slow. Decorative image objects should use transparent assets only when approved and should not capture pointer input or accessibility focus.

Reduced motion must disable continuous ribbon motion, large parallax and scroll pinning; content must stay visible and flow in document order. Keep one shared `ScrollRuntime` and Lenis/GSAP ticker; do not create section-local RAF loops or independent scroll engines. Preserve Skills pin-state communication with Header until both are deliberately migrated together.

## Reference inventory and visual observations

Preserve these original filenames and capitalization. Images were visually inspected in this inventory.

| Section | Reference files | Observed composition and treatment |
|---|---|---|
| Header | `Header/Screenshot 2026-12-16 001754.png` | Very narrow strip with a desktop AK mark, horizontal links, active pill and dark résumé control, alongside a partial mobile header with menu icon. It is not a complete page reference and gives limited mobile behavior detail. |
| Hero | `Hero/Glossy Silver Software Developer Portfolio.png` | Wide desktop composition: graphite serif name and intro on the left, layered tilted glass profile card on the right, silver flowing contours behind both, framed glossy monitor-like perimeter. Reference art includes résumé/projects controls, location and technology chips that are not approved Hero content; omit them. No dedicated mobile Hero image exists. |
| Experience | `Experience/Professional Journey Experience Timeline.png`; `Experience/Professional Journey Timeline UI.png` | First is wide desktop with two broad cards alternating around a central curved timeline. Second is tall mobile with stacked full-width cards, date nodes and decorative cargo ship/globe and produce basket. Both use translucent rounded panels, silver curves and small warm highlights. Keep actual content and avoid generated company logos. |
| Skills | `Skills/Skills & Technical Tools Dashboard-1.png`; `Skills/Skills & Technical Tools Infographic-2.png` | Tall concept uses seven horizontal rows with a left illustration and technology chips; wide concept uses a responsive-looking grid of seven separate category cards, each with recognizable technology icons and labels. Neither depicts the current pinned depth animation. The final presentation choice is pending owner approval; preserve the animation infrastructure until then. |
| Projects | `Projects/Futuristic Glass Projects Portfolio-2.png`; `Projects/Platinum Portfolio Projects Showcase-1.png` | Wide concept uses two horizontal feature cards with laptop previews, feature list, metrics, technology badges and repository buttons. Tall concept stacks project cards, combines text/features with device or product illustration, then technology chips and repositories. Reference screenshots/illustrations contain generated UI and details; do not treat them as real project screenshots or facts. Continue using current temporary previews until owner screenshots arrive. |
| Education | `Education/Luxury Metallic Education Timeline-1.png`; `Education/Platinum Glassmorphism Education Journey-2.png` | Use a wide three-card sequence on desktop and a stacked vertical timeline on mobile. Apply the same layered reflective Platinum edge language as the Hero profile card, with approved institution illustrations and centralized academic details. |
| About | `About/Platinum Gold About Me Portfolio.png` | Tall editorial layout: main biography near the top beside a laptop/code illustration, then career transition and motivation panels, followed by a quote strip. Fine wave details frame the composition. Preserve all approved About copy; the reference is not a desktop/mobile pair. |
| Contact | `Contact/Elegant Gold Contact Page-1.png`; `Contact/Luxe Gold Get in Touch Interface-2.png` | Wide concept has contact details and decorative laptop on the left, form panel on the right. Tall concept stacks intro, decorative mail illustration, email/LinkedIn cards and form. Preserve the existing actual form behavior and official contact details; artwork does not replace the real EmailJS integration. |

## Cross-section composition

The references repeatedly use a pale pearl/silver field, charcoal typography, rounded translucent panels, reflective silver outlines, soft shadows, and sinuous silver ribbons carrying pinpoint champagne highlights. Apply these as a shared visual language, while varying section composition to suit content. Avoid a single repeated dashboard/card layout across every section.

Since no complete portfolio board exists, implement section transitions as subtle shared motifs rather than attempting to reconstruct exact unseen continuity. Ensure ribbons do not cross or obscure text, controls or focus rings. Visual hierarchy should come from typography, spacing and material contrast rather than glow intensity.

## Responsive guidance

- Use the wide Experience, Projects, Education and Contact references as composition guides for desktop; use their tall counterparts as mobile reflow guidance where provided.
- The tall Skills dashboard and wide Skills infographic show different layout arrangements. Keep all seven categories and their item labels readable at every width. Reduced-motion presentation must expose all categories in natural flow.
- The About concept is tall only. Design its desktop grid using the existing About content structure and the same visual hierarchy; do not infer a missing exact desktop composition.
- The Hero concept is wide only. Create a carefully composed mobile reflow from the approved Hero content and portrait; do not add the reference's unapproved content.
- Use fluid type and spacing, bounded readable line lengths, wrapping technology badges and stacked content where columns become narrow. Check 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS-pixel widths.
- Respect touch scrolling, keyboard navigation and reduced-motion preferences. Do not pin content in a way that clips or hides information.

## Asset policy

- Retain the approved light portrait at `src/assets/images/profiles/myImgWhite.png`; preserve the source file and subject appearance. Keep the dark portrait and all earlier references in the repository during migration; do not delete assets in this design phase.
- Keep `public/resume/AswinKrishna_Resume.pdf` and its existing native download behavior.
- Project preview URLs remain temporary until the owner supplies actual screenshots. Do not fabricate UI screenshots or imply reference mockups are the live products.
- Experience, Projects, Education, About and Contact now reuse approved decorative 3D assets from `src/assets/`. Institution artwork is decorative and is not described as an official certificate or campus photograph.

## Education Cards

- The three records remain centralized in `src/data/portfolio.data.ts` and render through `src/components/common/EducationCard.tsx`.
- Larger screens show the cards in one horizontal row; mobile uses a vertical stack. A decorative Platinum wire sits behind the cards and changes orientation with the layout.
- Each card uses the approved 3D institution illustration, a layered silver frame inspired by the Hero profile-card border, and the exact institution, qualification, location and CGPA data.
- Education uses natural document flow and has no pin, page-turn timeline or separate Header event. Skills pinning remains unchanged.
- Keep image proportions and text readable on narrow screens.

## Skills motion decision

The current application has a seven-category CSS-perspective depth scene driven by one reversible GSAP/ScrollTrigger timeline, plus Header active-navigation coordination. The Platinum references instead show a static category dashboard/grid. The existing animation infrastructure is approved to remain during preparation. Final Skills markup, motion behavior, pinning and navigation interaction must be reviewed and approved before the Skills section is implemented.
