# Chronus Portfolio

A dark, terminal-inspired portfolio site for Jon Marien. It highlights security research, projects, community work, and contact paths in a compact editor-style layout built around the `chrono` identity.

The site is live at `chron0.tech`.

## What It Is

This repo contains the source for a personal portfolio where design is part of the signal: precise, security-minded, technical, and memorable without becoming a generic cyberpunk template.

The design leans into a sparse terminal/editor aesthetic: dark graphite surfaces, monospace chrome, IBM Plex Sans body copy, OKLCH color tokens, restrained purple/teal accents, and a cross-browser ASCII `// chrono` hero.

Content is data-driven so projects, security research, community entries, media, and contact links can be updated without rewriting page structure.

## Main Sections

- About: `whoami`, current focus, highlighted proof points, and profile badges.
- Security research: CVEs, audit remediations, CTF writeups, labs, and blog links.
- Projects: sortable case-file style project rows, details flips, links, and media previews.
- Community: hackathons, clubs, events, and leadership work.
- Resume: a four-track resume panel (appsec, software, pentest, leadership) with per-track highlights, skills, a matching PDF download, and the full role history.
- Contact: email and social links with visible hover/focus affordances.

## Resume PDFs

`src/data/resume.js` is the single source of truth for resume content. Each track points at a PDF under `public/resume/`:

| Track | File |
| --- | --- |
| appsec (canonical default) | `Jon_Marien_Resume.pdf` |
| software | `Jon_Marien_Resume_Software_Engineering.pdf` |
| pentest | `Jon_Marien_Resume_Penetration_Testing.pdf` |
| leadership | `Jon_Marien_Resume_Software_Engineering_Leadership.pdf` |

The canonical `/resume/Jon_Marien_Resume.pdf` path is what SEO metadata, the `application/pdf` alternate link, and the sitemap point at, so keep that filename stable. Copy new PDFs byte-for-byte from the source export rather than re-encoding them.

## Scripts

```sh
bun install
bun run dev
bun run test
bun run test:e2e
bun run build
```

## Repository Notes

Useful root docs:

- [PRODUCT.md](PRODUCT.md): audience, purpose, identity anchors, and product principles.
- [DESIGN.md](DESIGN.md): visual system, component rules, motion, and accessibility expectations.
- [DEVELOPMENT.md](DEVELOPMENT.md): setup, project structure, content updates, and deployment notes.
- [TESTING.md](TESTING.md): unit, e2e, build, and visual verification workflow.
- [AGENTS.md](AGENTS.md): guidance for AI agents working in this repo.
