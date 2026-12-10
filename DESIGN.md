# Approved portfolio design system

Use the section-specific reference as the visual authority only for its named section. For composite boards, inspect the relevant desktop or mobile portion. Never treat a full board as a website background. Recreate shapes, rules, waves, and panels with CSS/SVG and use actual supplied production assets for imagery.

## Reference inventory

- `Header/`: `DarkHeaderDesk.png`, `DarkHeaderMob.png`, `LightHeaderDesk.png`, `LightHeaderMob.png`
- `Hero/`: `DarkHeroDesk&Mob.png`, `LightHeroDesk&Mob.png`
- `Hero_Section_My_Img/`: `myImgBlack.png`, `myImgWhite.png` (reference assets; production portraits have separate approved paths)
- `Experience/`: `DarkExpDesk.png`, `DarkExpMob.png`, `LigthExpDesk.png`, `LightExpMob.png`
- `Skills/`: `DarkSkillsDesk.png`, `DarkSkillsMob.png`, `LightSkillsDesk.png`, `LightSkillsMob.png`
- `Projects/`: `DarkProjectDEsk&Mob.png`, `DarkProjectDesk.png`, `LightProjectDesk&Mob.png`, `LightProjectDesk.png`, `LightProjectDesk2.png`
- `Education/`: `DarkEduDesk.png`, `LigthEduDesk.png` (each board contains desktop and mobile layouts)
- `About/`: `DarkAboutDesk.png`, `DarkAboutMob.png`, `LightAboutDesk.png`, `LightAboutMob.png`
- `Contact/`: `DarkContactDesk.png`, `DarkContactMob.png`, `LightContactDesk.png`, `LightContactMob.png`

Some Hero and Projects files combine desktop and mobile compositions. Education has no separate mobile files because both layouts appear on each theme's composite board. Filenames contain existing spelling/capitalization inconsistencies; preserve them. The exact contents of the Header bar should be read from Header references only; disregard Hero content beneath it. Read only Hero content from Hero references and disregard their mock navigation. Use the same section-only rule elsewhere.

## Shared visual system

- Dark: near-black and charcoal surfaces with metallic gold highlights. Light: warm ivory and champagne surfaces with gold accents. Avoid flat white and pure-black visual fields where the references use warmer tones.
- High-contrast editorial serif display headings paired with clean sans-serif navigation, controls, and body copy. Playfair Display and Inter are installed and selected as the initial font families.
- Section headings commonly pair a small uppercase, letter-spaced eyebrow and short gold rule with a large serif title. Gold may highlight a word or phrase.
- Rounded, softly raised cards use thin warm-metal borders, restrained shadows, subtle inner light and occasional muted glow. Keep effects behind readable content.
- Fine flowing gold/champagne line art and low-opacity glow or dot textures frame sections. Recreate with CSS or SVG decoration.
- Reusable icon tiles, compact technology chips, and clear outlined or gold-filled controls share consistent geometry.
- Use semantic CSS custom properties for background, raised/card/input surfaces, primary/secondary/muted text, accent, borders, shadows, gradients, typography, spacing, and radii. Tune contrast independently for both themes.

## Section observations

- **Header:** desktop references show a framed horizontal navigation bar, AK mark, section links, résumé control, and theme switch. Mobile uses a compact top bar and menu treatment. The current approved mobile control uses a gold three-line glyph that animates into a close mark. The résumé control downloads `AswinKrishna_Resume.pdf`. The active navigation state follows the Skills pin's full scroll range, so later links cannot take the underline before that sequence releases. Do not copy any Hero mockup beneath the navigation.
- **Hero:** follow only the dedicated Hero boards for layout. Approved content is limited to name, designation, short startup introduction, the five named social/contact icons, and approved profile portrait. No CTAs, résumé control, statistics, or extended biography. Use the official profile destinations in centralized portfolio data.
- **Experience:** desktop references use a vertical timeline and broad company cards; mobile stacks company content. Dates, facts, and copy come from `PORTFOLIO_CONTENT.md` only.
- **Skills & Technical Tools (newly approved direction):** this immersive design supersedes the previous static category-card grid. Keep the heading stationary within a full-width pinned scene on desktop, tablet, and mobile when motion is allowed. Show the first category immediately, then reveal one data-driven category at a time as a CSS-perspective depth layer, with its chapter number, Playfair Display category title, authentic technology icons, and centered labels. Use one scrubbed GSAP/ScrollTrigger timeline at a time for reversible transitions, with shorter scroll segments and tighter icon layouts on phones, and subtle concentric gold rings behind the content. Do not show a slide counter, progress bar, or scroll prompt. Preserve the near-black/metallic-gold dark palette and warm-ivory/champagne light palette using shared tokens. With reduced motion, show every category in natural document flow; never pin, clip, or hide skill information.
- **Projects:** broad feature cards pair product imagery with descriptions, features, tech stacks, and repository links. Mobile stacks each card and uses a collapsible Tech Stack control with a down/up chevron. Project details and achievements in the content document are approved. Temporary external previews are used until real screenshots arrive; preserve a 16:10 preview ratio and show a local icon fallback on image failure. Render all labeled repository links from each project's repository array.
- **Education:** timeline-like cards, institution marks, locations, qualification, and grades appear on both desktop and mobile portions of the composite boards. Data must match the approved content document.
- **About:** desktop uses a biography column with career/values content and a quote strip; mobile stacks these panels. Preserve approved prose from the content document.
- **Contact:** follow the section's own desktop/mobile compositions and use the official email and LinkedIn values in centralized portfolio data. The existing form sends through EmailJS using root `.env` configuration, with its current UI preserved. Show success only after provider acceptance; never simulate delivery. See `EMAILJS_SETUP.md` for configuration and anti-spam/CAPTCHA notes.

## Responsive behavior

Use shared semantic components and reflow them with CSS. Use a centered max-width content area, fluid type and spacing, and breakpoints guided by the supplied references. Cards, timelines, and columns become stacked layouts on narrow screens. Technology chips wrap. Keep touch controls comfortably sized. The mobile menu may have a distinct interaction state while sharing navigation data. Phone frames are presentation mockups, not page elements.

## Approved production assets and known gaps

The approved portraits are `src/assets/images/profiles/myImgBlack.png` for dark mode and `src/assets/images/profiles/myImgWhite.png` for light mode. Import both as static Vite assets. The approved resume exists at `public/resume/AswinKrishna_Resume.pdf`. Project previews use temporary external images until owner screenshots are supplied.

`PORTFOLIO_CONTENT.md` is the content authority for portfolio facts. Its remaining `TO_BE_PROVIDED` / `TO_BE_CONFIRMED` markers must never be rendered. Official social, contact, and repository URLs are supplied there and stored in `src/data/portfolio.data.ts`; project previews remain temporary until supplied screenshots arrive. Do not take claims or personal copy from reference images when they differ from the approved content.
