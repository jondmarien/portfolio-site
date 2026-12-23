const cccHeroImage = new URL('../../assets/raw/images/ccc-hero.png', import.meta.url).href;

export const securityResearch = [
  {
    id: 'datathon-audit-remediation',
    title: 'Sheridan Datathon Check-In App — 23-Finding Audit',
    href: 'https://github.com/gdgsheridan/QR-Code/pull/11',
    type: 'AUDIT',
    typeClass: 'audit',
    description:
      'Remediated every finding from the 2026 Station audit in one merged pull request: open redirect, spoofable rate limit, and role grants that skipped email verification.',
    impact:
      'Shipped a nonce-based Content Security Policy and closed the full finding set in a single reviewable change instead of a long tail of patches.',
  },
  {
    id: '7zip-cve-2024-11477',
    title: 'The 7-Zip Vulnerability Discovery — CVE-2024-11477',
    href: 'https://quartz.chron0.tech/ISSessions/Articles/24-25-Season/Fall-24/Session-5---2024-12-03/The-7-Zip-Vulnerability-Discovery-(CVE-2024-11477)',
    type: 'CVE',
    typeClass: 'cve',
    description: '7-Zip MarkZipBook out-of-bounds write. Remote code execution via crafted archive.',
    impact: 'Remote code execution research with real-world patching relevance across a widely installed archive tool.',
  },
  {
    id: 'papercut-cve-2023-27350',
    title: 'PaperCut Authentication Bypass — CVE-2023-27350',
    href: 'https://quartz.chron0.tech/TryHackMe/PaperCut/PaperCut-CVE-2023-27350',
    type: 'CVE',
    typeClass: 'cve',
    description: 'Unauthenticated RCE via the PaperCut NG/MF print management platform.',
    impact: 'Shows practical exploitation risk in enterprise print infrastructure and the value of fast patch validation.',
  },
  {
    id: 'gamefreak-teraleak',
    title: 'GameFreak Teraleak Analysis',
    href: 'https://quartz.chron0.tech/ISSessions/Articles/24-25-Season/Fall-24/Session-3---2024-10-29/GameFreak-Teraleak',
    type: 'ANALYSIS',
    typeClass: 'blog',
    description: 'Source code leak post-mortem — what was exposed and what it reveals about game dev security.',
    impact: 'Connects incident response, source exposure, and developer security lessons in a public analysis format.',
  },
  {
    id: 'mr-robot-ctf',
    title: 'Mr. Robot CTF — Writeup',
    href: 'https://quartz.chron0.tech/TryHackMe/Mr.-Robot/Mr.-Robot-CTF---Writeup',
    type: 'CTF',
    typeClass: 'ctf',
    description: 'Full walkthrough: robots.txt recon, Hydra brute force, privilege escalation via SUID bit.',
    impact: 'Demonstrates end-to-end attack-path reasoning from reconnaissance through privilege escalation.',
  },
  {
    id: 'portswigger-bscp',
    title: 'PortSwigger BSCP Labs',
    href: 'https://quartz.chron0.tech/tags/bscp',
    type: 'LABS',
    typeClass: 'ctf',
    description: 'Web security labs — SQLi, XSS, SSRF, access control, business logic flaws.',
    impact: 'Documents repeated practice across the web vulnerability classes most relevant to application security.',
  },
  {
    id: 'chrono-cyber-chronicles',
    title: "More writeups → Chrono's Cyber Chronicles",
    href: 'https://quartz.chron0.tech',
    type: 'BLOG',
    typeClass: 'blog',
    description: 'TryHackMe, HackTheBox, ISSessions CTF writeups — ongoing.',
    impact: 'Keeps the research trail visible beyond a single homepage section.',
    media: {
      src: cccHeroImage,
      alt: "Chrono's Cyber Chronicles terminal homepage with an infinity hero image",
    },
  },
];
