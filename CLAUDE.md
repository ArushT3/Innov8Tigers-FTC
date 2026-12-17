# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Innov8Tigers website

Team website for **Innov8Tigers**, FIRST Tech Challenge (FTC) team **#31816** from Stonehill International
School, Bengaluru, India (est. 2025). Live at **https://innov8tigers.in**.

The robot code is NOT here. It lives in a separate private repo (`ArushT3/Beetron-Innov8Tigers`).

## How the site is built

- One page: `index.html` (HTML + inline `<style>` + inline `<script>`) plus `tailwind.css`, a generated Tailwind file.
  No JS framework, no package.json, no tests or linter.
- **Tailwind**: after adding or changing a Tailwind class in `index.html`, rebuild and commit `tailwind.css`, or the class
  does nothing: `npx tailwindcss@3.4.17 -i tailwind.input.css -o tailwind.css --minify`. Never edit `tailwind.css` by hand.
  Utilities are `!important` (so they beat the inline styles) and Tailwind's reset is off. Don't name your own classes after
  Tailwind utilities (`ring`, `blur`, `hidden`...): Tailwind will style them too.
- Preview: `open index.html` (macOS). Everything works over `file://`; no server needed.
- Images live in `images/`. Most member photos are `images/<FirstName>-FTC.jpeg`.
- Deployed by GitHub Pages from `main` via `.github/workflows/static.yml`. **Anything merged to `main` goes live.**
  The workflow uploads the entire repo root (`path: '.'`), so every committed file, including this one and
  `.DS_Store`, becomes publicly reachable. Don't commit anything that shouldn't be public.
- Social preview (`og:image`, etc.) in `<head>` uses absolute `https://innov8tigers.in/...` URLs, so changes
  to those images only show up after deploy.

### Page structure

It's a single-page app that uses hash routing. Each "page" is a `<section class="page" id="...">`, and only the one
matching `location.hash` gets the `on` class (an unknown hash falls back to `home`). A click handler intercepts
`<a href="#...">` links **only if the id is in `ids`**, so a section missing from `ids` silently won't open.

When you add a page you must update **both** of these in the `<script>` at the bottom:
- the `ids` array (every section id), and
- the `navHash` expression inside `show()` (a ternary chain, not an object), which keeps sub-pages highlighting
  their parent nav item (`decode-2025`/`beetron-2026` → `#seasons`, `honeyday-outreach`/
  `stonehill-government-school`/`bake-sale` → `#outreach`).

Current sections: `home`, `about`, `outreach`, `honeyday-outreach`, `stonehill-government-school`, `bake-sale`, `seasons`,
`decode-2025`, `beetron-2026`, `sponsors`, `support`.

Team members are NOT in the HTML. They're rendered into `#members` from the `roles` array in the script
(`[name, role, description, photo filename]`). The filename is used as-is (`images/` + filename), so it must
match the file on disk exactly, including case and extension.

iPhone photos often arrive as HEIC files with a `.jpeg` name, and Chrome won't show them. Check with `file images/x.jpeg`,
convert with `sips -s format jpeg -Z 1600 in.jpeg --out out.jpg`, and resize big photos to about 1600px before committing.

Social links appear in two places: the About section and the `<footer>`. Update both.

### Style conventions

- Dark theme. Black background with an animated starfield/comet `<canvas id="sky">`. CSS variables on `:root`:
  accent `--o: #ff7a00`, text `--t`, muted `--m`, borders `--line`.
- Fonts: Barlow (body), Barlow Condensed (headings), IBM Plex Mono (labels, nav, tags).
- Reuse the existing building blocks instead of inventing new ones: `.panels`/`.panel` (home photo strip), `.box` (card), `.grid` (card grid), `.tag`
  (small orange label), `.hero`, `.ph` (dashed placeholder for missing images), `h3` section labels.
  Section headings use `<h2 data-n="04 / Seasons">` (the number is the parent nav position).
- Paragraph breaks inside a `.box` use `</p><br><p>`.
- The claw slash (`#claws`, played by `show()` when the page changes) and the claw mark on the mission card are the site's
  signature. Keep them to those two places.
- Scroll reveal (`reveal()`/`check()` in the script): on every page except Seasons, blocks that start below the screen
  stay hidden until scrolled into view. Children of `.grid`, `.panels`, `.grid-cols-2` and `.event-image-pair` come in
  one after another, and `.center h4` stats count up when they appear. Nothing extra is needed when adding content.
- Keep it mobile-friendly. Check narrow widths after layout changes (the nav scrolls horizontally on phones).

## Content facts

- **2025–26 season: DECODE**, robot **Tigress**. It was the team's rookie season. The source is the team's DECODE
  portfolio (the robot is called "LENNY" there, but the team chose to keep **Tigress** on the site).
- **2026–27 season**: robot **BEETRON** (current). Its page is still mostly placeholders.
- Sponsor: **Collins Aerospace** (the only sponsor). They paid for registration, and engineers mentor the team.
  Don't show the registration amount.
- Outreach: Honey Day (bee farm visit tied to the BIOBUZZ theme; future biomimicry collaboration planned), the
  Stonehill Government School session (~75 students; FIRST/FTC, CAD, 3D printing, Scratch), and a bake sale (donuts,
  brownies, 3D-printed toys, resin-cut pieces; raised ₹10,520 for robot parts). Each has its own sub-page. The bake
  sale sits in a separate **Fundraising** block: full-width card with the "Total funds raised" stat stacked below it.
- Socials: YouTube `@Innov8Tigers`, Instagram `@innov8_tigers` (https://www.instagram.com/innov8_tigers/), confirmed.
- Still missing: BEETRON photo, `ananya-tayal.jpg` and `sanskriti-mehta.jpg` member photos
  (referenced in `roles` but not in `images/`, so the script shows their initials instead), 2025 competition results.

## Working rules

- Work on a branch and open a PR. **Don't push or merge to `main` unless AK explicitly says so.**
- AK edits in VS Code on a Mac and is fairly new to git, so explain git steps plainly.
- Don't invent facts (results, awards, numbers). Leave a clear `Placeholder: ...` line (existing ones are greppable
  with `grep -n Placeholder: index.html`) and ask.
