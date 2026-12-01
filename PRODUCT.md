# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Visitors looking at Jacob's work. The site is mainly a showcase: it should attract small-business owners who might hire Jacob for contract web work, and display their work to anyone else who visits (recruiters, engineers, people who know them).

## Product Purpose

Jacob Ota's personal site. It shows who they are, what they have built, their resume, and a little life outside code. Success is that a visitor sees the quality of the work, and a prospective contract client knows Jacob builds and reworks small-business sites and how to reach them.

## Positioning

A remote software engineer at College Board (Drupal, atomic UI design system) who also does contract Drupal and web work for small businesses, with sites that let owners manage their own content and take bookings. Software engineer on a team of three designing Park Factor, a baseball analytics mobile app. Former collegiate baseball player and resident assistant.

## Operating Context

Static site on GitHub Pages, deployed by a GitHub Actions workflow. Pages: Home, Resume, Projects, Contact, a 404 page, and a print-only `/resume/print` view that produces the one-page resume PDF. Resume content comes from a single data file used by both the page and the PDF. Visitors arrive from shared links (with a link-preview image) on phones and desktops.

## Capabilities and Constraints

- Vite, React, TypeScript, Tailwind CSS, Framer Motion, React Router.
- Content lives in `src/data/` and page files. Existing copy is approved and should stay as it is unless a change makes a statement untrue.
- Motion respects reduced-motion settings.
- Phones are a first-class target.

## Brand Commitments

- Name: Jacob Ota.
- One color scheme only, with no light/dark theme switching: charcoal, cream and teal.
- Clean, modern look.
- Photo captions in the personal gallery are Jacob's own words and are kept.
- Navigation: a Menu button at every screen size drops down a frosted-glass panel listing the pages, with a teal highlight that glides to the hovered page and no arrow icons. The header hides on scroll down and page changes show a progress line.
- Buttons use a frosted, liquid-glass treatment.
- Color follows 60-30-10: charcoal (dominant), cream, light teal.

## Evidence on Hand

- Portrait and nine personal photos in `public/images/`.
- Project visuals: `djb_golf.webp`, `trucha_website.webp`, `park_factor.webp` (logo). No visuals exist for the Portfolio, Cookbooked or Lost & Found projects.
- Live client sites: djbgolf.com and truchaflyfishing.com.
- Resume PDF at `public/Jacob_Ota_Resume.pdf`.
- There are no testimonials, client quotes, pricing or metrics; none may be invented.

## Product Principles

- Let the real work and real photos carry the site.
- A prospective client should always be one step from contacting Jacob.
- Professional first, still recognizably a person.
- Never state something about the work that isn't true.
