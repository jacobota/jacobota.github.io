---
name: Jacob Ota
description: "Clear Water: frosted cream glass over a charcoal ground with soft teal light, huge type, one color scheme."
colors:
  ground: "rgb(41 45 47)"
  paper: "rgb(242 233 214)"
  ink: "rgb(242 233 214)"
  charcoal: "rgb(30 33 35)"
  muted: "rgb(204 197 181)"
  muted-on-cream: "rgb(76 76 72)"
  line: "rgb(80 86 88)"
  line-on-cream: "rgb(205 193 168)"
  teal: "rgb(84 212 192)"
  teal-soft: "rgb(174 234 223)"
  teal-shadow: "rgb(16 112 99)"
  teal-deep: "rgb(11 118 104)"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Figtree, ui-sans-serif, sans-serif"
    fontSize: "clamp(4rem, 8.6vw, 7.25rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.038em"
  page-title:
    fontFamily: "Bricolage Grotesque, Figtree, ui-sans-serif, sans-serif"
    fontSize: "6rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, Figtree, ui-sans-serif, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Bricolage Grotesque, Figtree, ui-sans-serif, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  lead:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  button:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
  label:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
rounded:
  marker: "2px"
  inset: "1rem"
  photo: "1.5rem"
  card: "1.75rem"
  panel: "2rem"
  frame: "2.25rem"
  pill: "9999px"
spacing:
  gutter-sm: "20px"
  gutter: "32px"
  cluster: "12px"
  grid: "20px"
  card-sm: "20px"
  card: "28px"
  section-sm: "56px"
  section: "80px"
components:
  button-primary:
    backgroundColor: "rgb(84 212 192 / 0.93)"
    textColor: "{colors.charcoal}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-glass:
    backgroundColor: "rgb(242 233 214 / 0.91)"
    textColor: "{colors.charcoal}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  header-bar:
    backgroundColor: "rgb(41 45 47 / 0.78)"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 8px 0 20px"
    height: "64px"
  menu-dropdown:
    backgroundColor: "rgb(242 233 214 / 0.84)"
    textColor: "{colors.charcoal}"
    rounded: "28px"
    padding: "8px"
    width: "320px"
  menu-item-active:
    backgroundColor: "rgb(84 212 192 / 0.8)"
    rounded: "20px"
    height: "56px"
  glass-card:
    backgroundColor: "rgb(242 233 214 / 0.9)"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.card}"
    padding: "{spacing.card}"
  disc-toggle:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.pill}"
    size: "40px"
  tag:
    backgroundColor: "rgb(30 33 35 / 0.1)"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  status-live:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.charcoal}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  status-progress:
    backgroundColor: "{colors.teal-soft}"
    textColor: "{colors.charcoal}"
  status-done:
    backgroundColor: "rgb(30 33 35 / 0.1)"
    textColor: "{colors.charcoal}"
  skill-chip:
    backgroundColor: "rgb(242 233 214 / 0.9)"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.pill}"
    padding: "10px 16px"
  skill-chip-hover:
    backgroundColor: "{colors.teal}"
  photo-caption:
    backgroundColor: "rgb(242 233 214 / 0.95)"
    textColor: "{colors.charcoal}"
    rounded: "0.75rem"
    padding: "8px 14px"
---

# Design System: Jacob Ota

## Overview

**Creative North Star: "Clear Water"**

Frosted liquid glass floating over soft light. The page is a charcoal ground with a few fixed, faint pools of teal and cream light behind it. Content sits on slightly translucent cream panels that blur whatever passes underneath. The type is very large and heavy: cream on charcoal, charcoal on cream.

Everything that can be touched is rounded and behaves like a physical object: buttons lift and catch a sweep of light, a teal highlight glides between menu rows, clickable cards rise a few pixels and take a teal edge. Teal is the one accent and it marks actions, current states and small points of emphasis. Real photographs and real screenshots supply every other color on the page.

There is one color scheme, led by charcoal. A card-grid developer portfolio look and theme switching are confirmed rejections.

**Key Characteristics:**
- One scheme split 60 / 30 / 10: charcoal ground, cream glass, light teal.
- Huge, tightly tracked Bricolage Grotesque headings over quiet Figtree text.
- Frosted glass with a bright top edge and a soft, low drop shadow.
- Pills, circles and generously rounded panels.
- Springy, tactile hover and press responses, limited to hover-capable devices.
- Phones are a first-class layout, with smaller and fainter background light.

## Colors

A charcoal field, warm cream surfaces and one pale, clear teal.

### Primary
- **Clear Teal** (teal): primary buttons, the menu highlight, "Live" status, disc toggles, the short bars under headings, the timeline, the route progress line, text selection, bullets and link underlines on charcoal, and the brightest pool of background light.
- **Deep Teal** (teal-deep): bullets and link underlines on cream, where Clear Teal is too faint. The CSS `--mark` variable switches between the two by surface.
- **Shallow Teal** (teal-soft): the second pool of background light, "in progress" status.
- **Deep Teal Shade** (teal-shadow): shadow tint only, under teal surfaces and hovered cards and under the progress line.

### Neutral
- **Charcoal Ground** (ground): the page ground and the browser theme color, and at 80% the photo viewer scrim.
- **Cream** (paper): the base of every cream glass surface, as a nearly opaque gradient unless reduced transparency is requested. Also the solid fill behind screenshots and photo tiles.
- **Page Text** (ink): cream headings, body text, the caret and the focus ring on the charcoal ground.
- **Deep Charcoal** (charcoal): all text, icons and focus rings on cream and teal. At 10% it fills tags, "done" status, logo wells.
- **Secondary Text** (muted on charcoal, muted-on-cream on cream): intros, summaries, dates and metadata.
- **Rule Line** (line on charcoal, line-on-cream on cream): dividers inside open cards and screenshot borders.

In the CSS, `--ink`, `--muted` and `--line` change with the surface: `.glass`, `.btn`, `.on-cream`, `.bg-paper`, `.bg-teal` and `.bg-teal-soft` switch them to the cream-surface values. A new cream or teal surface needs one of these classes.

Pure white appears only as light: glass borders, inner top highlights and the moving sheen on buttons.

### Named Rules
**The 60-30-10 Rule.** Charcoal is the dominant color at about 60% of a screen, cream about 30%, light teal about 10%. If teal starts to read as a background, there is too much of it.

**The Charcoal on Teal Rule.** Teal is a surface, bar or underline. It is not a text color. Anything written on teal or cream is Deep Charcoal.

**The Surround Focus Rule.** The focus ring is a 2px outline offset by 3px, colored for the surface around the element: cream on charcoal, charcoal inside cream panels. A button that fills a whole card draws it 5px inside.

## Typography

**Display Font:** Bricolage Grotesque (with Figtree, ui-sans-serif, sans-serif)
**Body Font:** Figtree (with ui-sans-serif, system-ui, sans-serif)

**Character:** A heavy, compact grotesque with some quirk for names and headings, against an open, friendly sans for reading and controls.

### Hierarchy
- **Display** (800, display token, 0.92): the Home greeting. Below 768px it is `clamp(3.6rem, 17vw, 5.5rem)`.
- **Page title** (800, 6rem from 640px and 3.75rem below, 1): the h1 on Resume, Projects and Contact. The 404 headline is smaller (2.25rem to 3rem).
- **Headline** (800, 3rem from 640px and 1.875rem below, 1.05): section headings. Project group headings run 1.875rem to 2.25rem.
- **Title** (800, 1.25rem to 1.875rem by card size, tight leading): card, entry and contact-link titles and the header wordmark. A secondary clause inside an entry title drops to weight 500 in secondary text.
- **Lead** (400, 1.125rem to 1.25rem, 1.625): page intros, usually in secondary text.
- **Body** (400, 0.95rem below 640px and 1rem above, 1.625): paragraphs and bullets. Long text is held to about 70 characters per line with rem caps (32 to 41rem); `ch` runs wide in these faces, so check the rendered line.
- **Button** (600, 0.95rem): all button labels, in sentence case.
- **Label** (600 for status, 500 for tags, 0.75rem): status badges and tags. Dates and metadata run 0.75rem to 0.875rem at 500 or 600, with tabular figures on resume dates and counters.

Menu labels, photo captions on the featured tile and in the viewer, and the portrait caption use the display face at 600 to 800.

### Named Rules
**The Two Voices Rule.** Bricolage Grotesque speaks names, headings and glass captions. Figtree does the reading and the controls.

**The Tight Big Type Rule.** The larger the heading, the tighter it is set: -0.038em for the display, -0.035em for page titles, -0.025em for headings and titles. Body text keeps normal tracking.

## Layout

A single centered column with a 72rem maximum and side gutters of 20px, or 32px from 640px. Resume narrows to 56rem and Contact to 48rem.

Sections are separated by space alone, 56px top and bottom on phones and 80px from 640px. There are no section background bands or dividers. Inside sections, grids gap at 20px to 32px and button groups at 12px.

- **Hero:** one column on phones; from 768px a 1.45 to 1 split with copy left and the framed portrait right. The portrait is square on phones and 4:5 from 768px. On phones the primary button spans the full row above two half-width glass buttons.
- **Text columns:** the background prose is one column, then three from 1024px.
- **Card grids:** project cards go two-up from 768px and are top-aligned, so opening one does not stretch its neighbor.
- **Gallery:** two columns on phones and four from 768px, with one featured 2x2 tile. The lower rows stack on phones and become proportional pairs from 640px so wide group shots keep their shape.

### Named Rules
**The Real Work Rule.** Photographs and screenshots are shown large and in color, with crop positions chosen to keep faces in frame.

## Elevation & Depth

A hybrid of translucency and soft shadow. Depth comes first from blur and a bright edge, second from a wide, low, tightly pulled-in shadow that sits under an object rather than around it. Behind everything is a fixed layer of radial teal and cream light at z-index -1. Below 640px that light is smaller and fainter so charcoal still dominates.

Three surfaces. **Cream glass** (cards, buttons, footer) blurs 18px at 160% saturation over a 95% to 86% cream gradient. **Strong cream glass** (menu dropdown, photo captions) is more see-through, 84% to 72%, with a 24px blur at 180%. **Charcoal glass** (the header only) is a 78% to 66% charcoal gradient with a 22px blur and a 1.5px Clear Teal outline, so cream cards scrolling beneath stay distinct. A fourth, flat surface, the **charcoal panel** (a 3.5% cream tint with a 28% cream edge and no shadow), holds long lists: project cards, resume entries and resume skills. With reduced transparency, all glass becomes solid with no blur.

### Shadow Vocabulary
- **Glass rest** (`box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.65), 0 1px 2px rgb(0 0 0 / 0.2), 0 24px 48px -26px rgb(0 0 0 / 0.65)`): every standard glass surface.
- **Glass button** (`box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.95), inset 0 -8px 14px -12px rgb(17 23 23 / 0.28), 0 12px 22px -16px rgb(17 23 23 / 0.5)`): secondary buttons.
- **Teal button** (`box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.65), inset 0 -8px 14px -10px rgb(17 23 23 / 0.3), 0 14px 26px -16px rgb(16 112 99 / 0.85)`): primary buttons.
- **Card hover** (`box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.65), 0 28px 44px -26px rgb(0 0 0 / 0.75)`): lifted cards.
- **Photo** (`box-shadow: 0 18px 34px -20px rgb(0 0 0 / 0.7)`): gallery tiles. The enlarged photo uses `0 30px 60px -30px rgb(0 0 0 / 0.8)`.

### Named Rules
**The Light Behind Glass Rule.** Glass needs something to refract. Keep the fixed light behind the page whenever glass is used.

**The Sibling Glass Rule.** A blurred element is never the parent of a floating glass element. The header's glass is its own layer behind the content so the menu dropdown can blur the page.

**The Long List Rule.** Repeated entries in a long list use the charcoal panel. Cream is kept for the footer, buttons, menu, captions and a few key cards, so charcoal stays dominant on phones. Resume and Projects therefore carry much less cream than 30%.

**The Teal Shade Rule.** Teal buttons cast a Deep Teal Shade shadow. Cream glass, photos and lifted cards cast a black shadow on the charcoal.

## Shapes

Soft and round throughout. Controls are full pills or circles: buttons, the header bar, tags, badges, skill chips, disc toggles and heading bars. Containers step up with size: media inside a card (1rem), gallery photos and the enlarged photo (1.5rem from 640px, 1rem below on tiles), entry and project cards (1.75rem), large cards and the footer on phones (2rem), and the two largest panels, the portrait frame and the current-role panel (2.25rem). The footer becomes a pill from 640px. The only near-square shape is the bullet marker (8px square, 2px radius).

Glass edges are a 1px white line at 40% to 50% opacity. A framed image sits inside its glass with a 12px margin and its own concentric rounding.

## Components

Tactile and liquid: surfaces look wet and lit, and answer the pointer.

### Buttons
- **Shape:** pill, at least 48px tall, 24px side padding, ink label.
- **Primary:** a near-opaque teal gradient with a white inner highlight and teal shadow. It marks the main action of a group.
- **Glass:** a cream gradient with a 14px backdrop blur.
- **Hover / Active:** on hover-capable devices the button rises 2px and a skewed teal shimmer passes across it once in 0.8s and leaves no color behind (the teal primary button uses a white shimmer so it shows). Press scales to 0.97. The sheen is removed for reduced motion.
- **Round icon:** a 48px circular glass button for the photo viewer's close, previous and next controls.

### Chips
- **Tags:** small faintly shaded pills with medium-weight charcoal text. They are static.
- **Status badges:** teal for live, Shallow Teal for in progress, faint charcoal for done. A status beginning "Live" carries a pulsing ink dot, still under reduced motion.
- **Skill chips:** glass pills with a 16px monochrome icon or lettermark. Hover fills teal, lifts 2px, and tilts and enlarges the icon.

### Cards / Containers
- **Corner Style:** 1.75rem to 2.25rem by size.
- **Background:** standard glass.
- **Shadow Strategy:** Glass rest; cards that lift change to Card hover with a teal edge and rise 4px.
- **Internal Padding:** 20px rising to 28px; large panels 24px to 36px.
- **Expandable project card:** the whole closed face is one button holding title, status, summary and tags, with a 40px teal disc whose chevron turns over. Opening animates height in 0.3s and reveals, under a rule line, the image, bulleted details and link buttons (first primary, rest glass).
- **Link card:** a whole-card link with a 56px rounded teal icon tile and a trailing arrow that slides right on hover.
- **Screenshot:** the whole image at its own shape, with a thin rule-line border and 1rem corners. No imitation browser chrome, and no fixed-height cropping.

### Text Links
Semibold text in the surrounding color over a teal underline 0.18em thick that grows into a full highlight on hover.

### Lists
Bullets are small teal squares with 10px between items.

### Navigation
- **Header:** a floating 64px charcoal-glass pill with a teal outline, 12px from the top, with the cream wordmark left and a cream glass Menu button right at every screen size. It is sticky, slides away on downward scroll and returns on upward scroll or keyboard focus. It stays put while the menu is open and under reduced motion.
- **Menu button:** the label changes between Menu and Close while two bars cross into an X.
- **Footer:** a glass container with secondary text and teal-underline links.
- **Route progress:** a 4px teal line sweeps the top edge on page changes, skipped on first load and for reduced motion.

### Menu Dropdown
Opening the menu drops a strong-glass panel under the button: up to 20rem wide, 1.75rem corners, 8px padding. It unfolds from its top right corner and the four pages slide in 50ms apart. Each row is at least 3.5rem tall with a 1.5rem display label. One teal highlight (80% opacity, 1.25rem corners) rests on the current page and glides to whichever row is hovered or focused, and that label shifts 6px right. Rows have no arrow icon. The current page also has a heavier label and a small ink dot. Escape, an outside press, tabbing out or a route change closes the menu, and arrow keys move between items.

### Section Heading
A headline with a short teal pill bar beneath it (64px by 6px) that draws from the left as the heading reveals. The Home role line carries a 40px version of the bar beside it.

### Gallery and Photo Viewer
Tiles carry a strong-glass caption in the lower left. The only hover effect is the photo scaling to 1.05. The viewer is a blurred charcoal scrim with the photo, round glass controls and a glass caption with a position counter. The photo grows out of the pressed thumbnail in 0.46s; Next slides the new photo in from the right and Previous from the left. It supports arrow keys, swipe and Escape.

### Timeline
Dated resume entries hang from a 2px teal line with a 14px teal dot ringed in the page text color. Dots pop in and the line draws downward as entries reveal.

### Motion
The shared easing is `cubic-bezier(0.22, 1, 0.36, 1)`. Blocks fade and rise 24px over 0.6s the first time any part of them is on screen, 80ms apart with no block waiting more than 0.4s, and then stay. The trigger area is the whole viewport, so nothing on screen can be left hidden. The Home entrance plays once per visit. Page changes use a 0.25s fade and shift. Only clickable cards lift on hover. Under reduced motion nothing moves, grows or tilts, including on hover and press.

## Do's and Don'ts

### Do:
- **Do** keep one scheme and the 60 / 30 / 10 split of charcoal, cream glass and light teal.
- **Do** build raised surfaces from the glass recipe: cream gradient, backdrop blur, white edge and the soft low shadow.
- **Do** keep the reduced-transparency fallback of solid cream for every new glass surface.
- **Do** set text in cream on charcoal and in charcoal on cream and teal.
- **Do** make controls pills or circles, with buttons at least 48px tall.
- **Do** limit lifts, swells and sheens to hover-capable devices, and give keyboard focus a visible equivalent.
- **Do** animate with transform, opacity and the shared easing, and respect reduced motion.
- **Do** keep navigation as the Menu button and its frosted dropdown panel at every width.

### Don't:
- **Don't** add a second color scheme or a theme switcher.
- **Don't** use teal as a text color or as the dominant page color.
- **Don't** add arrow icons to the menu rows.
- **Don't** nest floating glass inside another blurred element.
- **Don't** use hard-edged or offset shadows; shadows here are soft and pulled in beneath the object.
- **Don't** introduce a second accent hue; other color comes from photographs, screenshots and project logos.
- **Don't** carry the print-only resume view's styling (Inter, black on white) into the web pages. It is outside this system.
