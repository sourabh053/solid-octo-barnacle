# Roadmap

Two-week plan for the portfolio. Work is a queue: each session takes the next unchecked items.

## Rules for each session ("go")

1. `git pull`, then take the next **2–3 unchecked, unblocked** items, top to bottom.
2. One commit per item. Tick its box in this file in the same commit.
3. Before each commit: `npm run check` and `npm run build` must pass.
4. Commits use the repo's personal email (already set in local git config). No co-author tags.
5. Push to `origin main` at the end of the session.
6. Items marked **blocked** wait for input from Sourabh (resume, designs, settings); skip them until it arrives.

## Day 1

- [x] Add this roadmap
- [x] Replace default Astro favicon with initials
- [x] Add Prettier with the Astro plugin and a `format` script

## Day 2

- [x] Format the codebase with Prettier
- [x] GitHub Actions CI: run `check` and `build` on every push

## Day 3

- [x] Hero call-to-action buttons (View projects, Contact)
- [x] Inline SVG icons for social links in Contact

## Day 4

- [x] Skills section, data-driven from `profile.ts`
- [x] Education section, data-driven from `profile.ts`
- [x] Add Skills to the header nav

## Day 5

- [x] Dark-mode toggle that respects system preference and remembers the choice
- [x] Prevent theme flash on page load

## Day 6

- [x] Highlight the active section in the header nav while scrolling
- [x] Use Header and Footer on the 404 page

## Day 7

- [x] Deploy to GitHub Pages with a GitHub Actions workflow (**blocked**: enable Pages in repo settings → Source: GitHub Actions)
- [x] Set `site` in Astro config and add a sitemap

## Day 8

- [ ] Social share image (Open Graph image)
- [x] Canonical URL and `og:url` meta tags

## Day 9

- [x] Fill name, role, summary and links from resume (**blocked**: resume)
- [x] Fill experience from resume (**blocked**: resume)

## Day 10

- [ ] Fill projects from resume (**blocked**: resume)
- [ ] Fill skills and education from resume (**blocked**: resume)

## Day 11

- [ ] Resume PDF download button (**blocked**: resume PDF)
- [x] "Back to top" link in the footer

## Day 12

- [ ] Apply design: fonts and type scale (**blocked**: designs)
- [ ] Apply design: colors and spacing (**blocked**: designs)

## Day 13

- [ ] Apply design: section layouts (**blocked**: designs)
- [x] Subtle entrance animations, respecting reduced motion

## Day 14

- [ ] Accessibility and Lighthouse pass; fix findings (manual pass done Dec 17: contrast + labels fixed; Lighthouse run still pending)
- [ ] Update README with deploy steps and how to edit content

## Extra (unblocked)

Added Dec 11 while Pages, resume and designs are pending. Taken in order like the days above.

- [x] Extend roadmap with unblocked tasks
- [x] Visible focus styles for keyboard users
- [x] Label the home link and main nav for screen readers
- [x] Keep browser theme-color in sync with the dark-mode toggle
- [x] Hide the theme toggle when JavaScript is disabled
- [x] Dependabot for npm and GitHub Actions
- [x] Recommend Prettier and Tailwind VS Code extensions
- [x] Make internal links work under a base path (for GitHub Pages project URLs)
- [x] Print stylesheet so the page prints cleanly
- [x] Update dependencies within their version ranges
- [x] Single `npm run ci` script used by the CI workflow
- [x] README: how to edit site content
- [x] JSON-LD Person structured data for search engines
