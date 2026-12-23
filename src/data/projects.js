const featuredProjectOrder = [
  'fantasy-ctf',
  'd-sports',
  'datathon-check-in',
  'nexus-c2',
  'automotive-security-capstone',
  'burpcord',
  'memoryanalysis-powershell',
  'bearhacks-web-portals',
];

const archiveProjectOrder = [
  'link-shortener',
  'ai-ugc-pipeline',
  'orca-discord-presence',
  'lacedja-fish-map',
  'qrcoder',
  'mediacoder',
  'ctfd-live-scoreboard',
  'gh-oauth-helper',
];

export const impressiveProjectOrder = [
  'fantasy-ctf',
  'd-sports',
  'datathon-check-in',
  'automotive-security-capstone',
  'nexus-c2',
  'memoryanalysis-powershell',
  'burpcord',
  'bearhacks-web-portals',
  'ctfd-live-scoreboard',
  'orca-discord-presence',
  'ai-ugc-pipeline',
  'lacedja-fish-map',
  'link-shortener',
  'hemostat',
  'bearhacks-backend',
  'gh-oauth-helper',
  'health-companion',
  'contextual',
  'qrcoder',
  'mediacoder',
  'dvulndb',
  'tuneflow',
  'aoc-2025',
];

export const projectSortOptions = [
  { label: 'default', value: 'default' },
  { label: 'impressive', value: 'impressive' },
  { label: 'date ↓', value: 'date-desc' },
  { label: 'date ↑', value: 'date-asc' },
  { label: 'A-Z', value: 'alpha-asc' },
  { label: 'Z-A', value: 'alpha-desc' },
];

const dSportsImage = new URL('../../assets/raw/images/d-sports.png', import.meta.url).href;
const linkCoderImage = new URL('../../assets/raw/images/linkcoder.png', import.meta.url).href;
const qrCoderImage = new URL('../../assets/raw/images/qrcoder.png', import.meta.url).href;
const mediaCoderImage = new URL('../../assets/raw/images/mediacoder.png', import.meta.url).href;
const ctfdLiveScoreboardQuestsImage = new URL(
  '../../assets/raw/images/ctfd-live-scoreboard-quests.png',
  import.meta.url
).href;
const ctfdLiveScoreboardTopTeamsImage = new URL(
  '../../assets/raw/images/ctfd-live-scoreboard-top-teams.png',
  import.meta.url
).href;
const autoCapstoneLoadingImage = new URL('../../assets/raw/images/auto-capstone-loading-screen.png', import.meta.url).href;
const autoCapstoneMenuImage = new URL('../../assets/raw/images/auto-capstone-menu-screen.png', import.meta.url).href;
const autoCapstoneMainImage = new URL('../../assets/raw/images/auto-capstone-main-screen.png', import.meta.url).href;
const autoCapstoneExitImage = new URL('../../assets/raw/images/auto-capstone-exit-screen.png', import.meta.url).href;
const autoCapstoneGoodbyeImage = new URL(
  '../../assets/raw/images/auto-capstone-goodbye-screen.png',
  import.meta.url
).href;
const bearhacksAdminPortalImage = new URL('../../assets/raw/images/bearhacks-admin-portal.png', import.meta.url).href;
const bearhacksUserPortalProfileImage = new URL(
  '../../assets/raw/images/bearhacks-user-portal-profile.png',
  import.meta.url
).href;
const bearhacksUserPortalImage = new URL('../../assets/raw/images/bearhacks-user-portal.png', import.meta.url).href;

const capstoneMedia = [
  {
    type: 'image',
    src: autoCapstoneLoadingImage,
    alt: 'Loading Screen',
    fit: 'contain',
  },
  {
    type: 'image',
    src: autoCapstoneMenuImage,
    alt: 'Menu Screen',
    fit: 'contain',
  },
  {
    type: 'image',
    src: autoCapstoneMainImage,
    alt: 'Main Screen',
    fit: 'contain',
  },
  {
    type: 'image',
    src: autoCapstoneExitImage,
    alt: 'Exit Dashboard',
    fit: 'contain',
  },
  {
    type: 'image',
    src: autoCapstoneGoodbyeImage,
    alt: 'Goodbye Screen',
    fit: 'contain',
  },
];

const bearhacksPortalMedia = [
  {
    type: 'image',
    src: bearhacksAdminPortalImage,
    alt: 'BearHacks admin portal',
    fit: 'contain',
  },
  {
    type: 'image',
    src: bearhacksUserPortalProfileImage,
    alt: 'BearHacks user portal profile',
    fit: 'contain',
  },
  {
    type: 'image',
    src: bearhacksUserPortalImage,
    alt: 'BearHacks user portal sign-in',
    fit: 'contain',
  },
];

const ctfdLiveScoreboardMedia = [
  {
    type: 'image',
    src: ctfdLiveScoreboardQuestsImage,
    alt: 'CTFd live scoreboard quests view',
    fit: 'contain',
  },
  {
    type: 'image',
    src: ctfdLiveScoreboardTopTeamsImage,
    alt: 'CTFd live scoreboard top teams',
    fit: 'contain',
  },
];

// Placeholder media for FantasyCTF — reuses the live scoreboard screenshots for now.
// Swap these `src` references when fantasy-themed site screenshots are added.
const fantasyCtfMedia = [
  {
    type: 'image',
    src: ctfdLiveScoreboardQuestsImage,
    alt: 'FantasyCTF quest board',
    fit: 'contain',
  },
  {
    type: 'image',
    src: ctfdLiveScoreboardTopTeamsImage,
    alt: 'FantasyCTF top adventurers',
    fit: 'contain',
  },
];

const projectEntries = [
  {
    id: 'fantasy-ctf',
    name: 'FantasyCTF',
    startDate: '2025-12-01',
    updatedDate: '2026-05-11',
    href: 'https://ctf.chron0.tech',
    description:
      '22-challenge high-fantasy CTF, permanently self-hosted at ctf.chron0.tech. Three-repo system: Dockerized challenges + CTFd infra, a React 19 SPA, and a custom CTFd theme — with BYO-key LLM challenges that carry zero shared quota or abuse cost.',
    linkLabel: 'ctf.chron0.tech ↗',
    links: [
      { href: 'https://ctf.chron0.tech', label: 'ctf.chron0.tech ↗' },
      { href: 'https://github.com/jondmarien/fantasy_ctf_challs', label: 'challenges repo ↗' },
      { href: 'https://github.com/jondmarien/ctfd-live-scoreboard', label: 'site repo ↗' },
    ],
    logo: {
      src: new URL('../../assets/raw/logos/issessions.svg', import.meta.url).href,
      alt: 'FantasyCTF logo',
    },
    media: fantasyCtfMedia,
    moreInfo: {
      role: 'Challenge designer / site builder / infra operator',
      status: 'Permanent self-hosted CTF',
      details: [
        'Permanent self-hosted CTF on my own domain. Originally designed for the ',
        { text: '300+ attendee', emphasis: 'strong' },
        ' ISSessions Fantasy 2026 hybrid event, then migrated off the club’s hosted CTFd to a personal Hetzner stack. Three repos in concert: a Dockerized challenge + CTFd infra monorepo, a React 19 SPA on Vercel, and a custom CTFd Jinja theme built on the same tavern design system.',
      ],
      stats: [
        { label: 'Challenges', value: '22 across crypto, prog, OSINT, rev, LLM, misc' },
        { label: 'Difficulty', value: 'Beginner → Mythic (100 → 2000 GP)' },
        { label: 'Stack', value: 'CTFd + custom theme + React 19 SPA' },
        { label: 'Infra', value: 'Hetzner CPX21 + Traefik + LiteLLM (~$10/mo)' },
        { label: 'LLM design', value: 'BYO-key — zero shared quota, zero abuse vector' },
      ],
      screenshots: [],
    },
    featured: true,
    tags: [
      { label: 'TypeScript', type: 'ts' },
      { label: 'security', type: 'sec' },
      { label: 'self-hosted', type: 'web' },
    ],
  },
  {
    id: 'd-sports',
    name: 'D-Sports',
    startDate: '2025-05-01',
    updatedDate: '2026-12-22',
    href: 'https://d-sports.org',
    description:
      'Hockey-focused fan engagement platform: PWA, React Native app, digital collectibles, wallets, and global leaderboards. I wrote 66% of the backend and 77% of the app across 840 merged PRs, then pentested it.',
    linkLabel: 'd-sports.org ↗',
    links: [
      { href: 'https://d-sports.org', label: 'd-sports.org ↗' },
      { href: 'https://app.d-sports.org', label: 'app.d-sports.org ↗' },
    ],
    media: {
      type: 'image',
      src: dSportsImage,
      alt: 'D-Sports app preview',
    },
    moreInfo: {
      role: 'CTO / Lead Software Engineer, Full-Stack & Security',
      status: 'Live sports engagement ecosystem',
      details: [
        'Hockey-focused fan engagement platform spanning a Progressive Web App, marketing site, native mobile app, wallet-enabled digital collectibles, leaderboards, and ',
        { text: 'Mic’d Up live audio rooms', emphasis: 'strong' },
        '. I threat model new features, then pentest auth, sessions, and REST APIs with Burp Suite and fix the findings in the same codebase.',
      ],
      stats: [
        { label: 'Commits', value: '66% backend / 77% React Native' },
        { label: 'Pull requests', value: '840 merged' },
        { label: 'Native modules', value: '24 Expo modules in Swift + Kotlin' },
        { label: 'CI', value: '18,000+ tests gated per PR' },
        { label: 'Users', value: '100+ across 3 countries' },
      ],
    },
    featured: true,
    tags: [
      { label: 'TypeScript', type: 'ts' },
      { label: 'React Native', type: 'ts' },
      { label: 'security', type: 'sec' },
    ],
  },
  {
    id: 'datathon-check-in',
    name: 'Datathon Check-In App',
    startDate: '2026-09-24',
    endDate: '2026-11-07',
    updatedDate: '2026-11-07',
    href: 'https://station.sheridandatathon.com',
    description:
      'QR check-in for Sheridan Datathon club events. Fixed all 23 findings from the Station security audit in one merged PR — open redirect, spoofable rate limit, role grants that skipped email verification — then shipped a nonce-based CSP.',
    linkLabel: 'station ↗',
    links: [
      { href: 'https://station.sheridandatathon.com', label: 'station ↗' },
      { href: 'https://github.com/gdgsheridan/QR-Code', label: 'github ↗' },
      { href: 'https://github.com/gdgsheridan/QR-Code/pull/11', label: 'audit fix pr ↗' },
    ],
    moreInfo: {
      role: 'Security remediation',
      status: 'Audit closed, app in production',
      details: [
        'QR pass check-in for club events, with door/meal/workshop checkpoints, live attendance, and CSV export. I took the 2026-10-31 Station audit and closed the whole finding set in a single reviewable pull request, including 10 follow-ups, then moved the app to a ',
        { text: 'nonce-based Content Security Policy', emphasis: 'strong' },
        '.',
      ],
      stats: [
        { label: 'Findings fixed', value: '23 + 10 follow-ups' },
        { label: 'Shipped in', value: 'one merged PR' },
        { label: 'Headline bugs', value: 'open redirect, spoofable rate limit' },
        { label: 'Access control', value: 'role grants now verify email' },
        { label: 'CSP', value: 'nonce-based' },
      ],
      screenshots: [],
    },
    featured: true,
    tags: [
      { label: 'TypeScript', type: 'ts' },
      { label: 'Next.js', type: 'web' },
      { label: 'security', type: 'sec' },
    ],
  },
  {
    id: 'bearhacks-web-portals',
    name: 'BearHacks Web Portals',
    startDate: '2026-01-15',
    endDate: '2026-04-26',
    updatedDate: '2026-04-26',
    href: 'https://github.com/jondmarien/bearhacks-web-portals',
    description:
      "Registration and admin portals for BearHacks 2026 — Sheridan College's hybrid hackathon, completed after the event weekend.",
    linkLabel: 'github ↗',
    links: [
      { href: 'https://github.com/jondmarien/bearhacks-web-portals', label: 'github ↗' },
      { href: 'https://me.bearhacks.com', label: 'user portal ↗' },
      { href: 'https://admin.bearhacks.com', label: 'admin portal ↗' },
    ],
    logo: {
      src: new URL('../../assets/raw/logos/bearhacks.svg', import.meta.url).href,
      alt: 'BearHacks logo',
    },
    media: bearhacksPortalMedia,
    moreInfo: {
      role: 'Dev Lead / Core Organizer',
      status: 'BearHacks 2026 completed',
      details: [
        'Led development and shipped the attendee and admin portals used for BearHacks 2026. Stats are backed by Vercel Analytics and Observability data; Analytics was enabled Day 1 night, after the main Day 1 event day, so visitor totals undercount the full weekend. The Day 1 boba/momo ordering flow worked for the large majority of ',
        { text: '200+ hackers', emphasis: 'strong' },
        ', with only about 5-10 reported issues.',
      ],
      stats: [
        { label: 'Attendee portal', value: '119 visitors' },
        { label: 'Attendee edge requests', value: '29K' },
        { label: 'Attendee errors/timeouts', value: '0% / 0%' },
        { label: 'Boba/momo reliability', value: '~95%+ success' },
        { label: 'Attendee cache hits', value: '97.9%' },
        { label: 'Attendee views', value: '312 page views' },
        { label: 'Attendee function invocations', value: '4.1K' },
        { label: 'Attendee data transfer', value: '449 MB out / 35 MB in' },
        { label: 'Attendee ISR reads/writes', value: '657 / 0' },
        { label: 'Attendee top route', value: '/contacts/[id] 2.8K' },
        { label: 'Admin portal', value: '7 visitors' },
        { label: 'Admin views', value: '15 page views' },
        { label: 'Admin edge requests', value: '5.7K' },
        { label: 'Admin function invocations', value: '896' },
        { label: 'Admin errors/timeouts', value: '0% / 0%' },
        { label: 'Admin data transfer', value: '36 MB out / 7 MB in' },
        { label: 'Admin ISR reads/writes', value: '591 / 0' },
        { label: 'Admin cache hits', value: '89.2%' },
        { label: 'Top attendee referrers', value: 'Google + LinkedIn' },
        { label: 'Attendee devices', value: '89% mobile' },
        { label: 'Average deploy time', value: '~12s' },
      ],
      screenshots: [],
    },
    featured: true,
    tags: [
      { label: 'TypeScript', type: 'ts' },
      { label: 'web', type: 'web' },
    ],
  },
  {
    id: 'bearhacks-backend',
    name: 'BearHacks Backend',
    startDate: '2026-01-15',
    endDate: '2026-04-26',
    updatedDate: '2026-04-26',
    href: 'https://github.com/jondmarien/bearhacks-backend',
    description:
      'FastAPI backend for BearHacks 2026. Supabase auth/database, QR claiming, hacker profiles, social networking, admin tools, email campaigns, wallet passes, and boba/momo ordering APIs.',
    linkLabel: 'github ↗',
    links: [
      { href: 'https://github.com/jondmarien/bearhacks-backend', label: 'github ↗' },
      { href: 'https://api.bearhacks.com', label: 'backend api ↗' },
    ],
    moreInfo: {
      role: 'Backend Lead / Dev Lead',
      status: 'Render-hosted event backend',
      details:
        'Production API behind BearHacks 2026 user/admin portals, hosted on Render at api.bearhacks.com and backed by Supabase Auth/PostgreSQL for authenticated event workflows.',
      stats: [
        { label: 'Event window', value: 'Apr 24-26, 2026' },
        { label: 'Traffic', value: '28.4K requests' },
        { label: 'Render logs', value: '77.2K exported logs' },
        { label: 'Deploys', value: '7 deploys during event weekend' },
        { label: 'Latency', value: '~240ms avg p50 / ~923ms avg p99' },
        { label: 'Top routes', value: 'boba, social, portal, QR, admin' },
        { label: 'Memory', value: '~142 MB avg / 149 MB max' },
      ],
      screenshots: [],
    },
    tags: [
      { label: 'Python', type: 'py' },
      { label: 'FastAPI', type: 'web' },
      { label: 'Supabase', type: 'web' },
    ],
  },
  {
    id: 'link-shortener',
    name: 'LinkCoder',
    startDate: '2026-03-01',
    updatedDate: '2026-04-15',
    href: 'https://github.com/jondmarien/linkcoder',
    description:
      'Cloudflare Workers link shortener with auth, dashboard, redirect caching, click analytics, automated link scanning, and an admin review queue for abuse.',
    linkLabel: 'github ↗',
    links: [
      { href: 'https://github.com/jondmarien/linkcoder', label: 'github ↗' },
      { href: 'https://link.chron0.tech', label: 'linkcoder ↗' },
    ],
    moreInfo: {
      role: 'Builder / maintainer',
      status: 'Live',
      details:
        'Single Cloudflare Worker for the public landing page, auth, dashboard, link creation, redirects, abuse reports, admin review, and owner analytics.',
      stats: [
        { label: 'Runtime', value: 'Cloudflare Workers + Hono' },
        { label: 'Storage', value: 'D1 source of truth + KV hot cache' },
        { label: 'Auth', value: 'Better Auth magic links + Google OAuth' },
        { label: 'Analytics', value: 'Cloudflare Analytics Engine' },
        { label: 'Abuse controls', value: 'rate limits + admin review queue' },
      ],
      screenshots: [],
    },
    media: {
      type: 'image',
      src: linkCoderImage,
      alt: 'LinkCoder dashboard preview',
      fit: 'cover',
      position: 'left top',
    },
    tags: [
      { label: 'TypeScript', type: 'ts' },
      { label: 'Cloudflare', type: 'web' },
      { label: 'links', type: 'web' },
    ],
  },
  {
    id: 'qrcoder',
    name: 'QRCoder',
    startDate: '2026-04-01',
    updatedDate: '2026-04-20',
    href: 'https://github.com/jondmarien/qrcoder',
    description: 'Custom QR code generator — branded QR codes with logo embedding and styling options.',
    linkLabel: 'github ↗',
    links: [
      { href: 'https://github.com/jondmarien/qrcoder', label: 'github ↗' },
      { href: 'https://qrcoder.chron0.tech', label: 'qrcoder ↗' },
    ],
    moreInfo: {
      role: 'Builder',
      status: 'Live',
      details:
        'Modern QR generator with real-time previews, adjustable size/error correction/colors/margins, and high-quality PNG, SVG, and PDF exports.',
      stats: [
        { label: 'Framework', value: 'Next.js 16 + React 19' },
        { label: 'Exports', value: 'PNG, SVG, PDF' },
        { label: 'UI', value: 'Tailwind CSS v4 + shadcn/ui' },
        { label: 'Processing', value: 'qrcode.react + Sharp + pdf-lib' },
      ],
      screenshots: [],
    },
    media: {
      type: 'image',
      src: qrCoderImage,
      alt: 'QRCoder generator preview',
      fit: 'cover',
      position: 'center top',
    },
    tags: [
      { label: 'TypeScript', type: 'ts' },
      { label: 'web', type: 'web' },
    ],
  },
  {
    id: 'mediacoder',
    name: 'MediaCoder',
    startDate: '2026-04-01',
    updatedDate: '2026-04-20',
    href: 'https://github.com/jondmarien/mediacoder',
    description: 'Media file converter and background removal tool. Built alongside QRCoder as a personal utility duo.',
    linkLabel: 'github ↗',
    links: [
      { href: 'https://github.com/jondmarien/mediacoder', label: 'github ↗' },
      { href: 'https://mediacoder.chron0.tech', label: 'mediacoder ↗' },
    ],
    moreInfo: {
      role: 'Builder',
      status: 'Live',
      details:
        'Privacy-focused media utility that processes files server-side for image/video conversion, quality controls, and algorithmic background removal.',
      stats: [
        { label: 'Framework', value: 'Next.js 16 + Bun' },
        { label: 'Images', value: 'JPEG, PNG, WebP, AVIF, TIFF' },
        { label: 'Video', value: 'MP4/H.264 + WebM/VP9 via FFmpeg' },
        { label: 'Processing', value: 'Sharp + fluent-ffmpeg' },
      ],
      screenshots: [],
    },
    media: {
      type: 'image',
      src: mediaCoderImage,
      alt: 'MediaCoder converter preview',
      fit: 'cover',
      position: 'center top',
    },
    tags: [
      { label: 'TypeScript', type: 'ts' },
      { label: 'web', type: 'web' },
    ],
  },
  {
    id: 'nexus-c2',
    name: 'Nexus C2',
    startDate: '2025-09-01',
    updatedDate: '2026-02-01',
    href: 'https://c2.chron0.tech',
    description:
      'Python C2 framework. Encrypted agent comms (Fernet), Rich TUI operator console, multi-platform payload delivery (Windows/Linux/macOS), Gatekeeper bypass, screenshot/webcam capture, hardware fingerprinting, loot auto-save, Ghost VPN social-engineering landing page.  Deployment paused at c2.chron0.tech.',
    linkLabel: 'c2 ↗',
    moreInfo: {
      role: 'Security research builder',
      status: 'Deployment paused',
      details:
        'Operator-focused Python C2 research project with a unified HTTP server/dashboard process, encrypted task/result channels, token auth, deploy routes, and a Ghost VPN landing page.',
      stats: [
        { label: 'Operator UI', value: 'Rich terminal dashboard' },
        { label: 'Crypto', value: 'Fernet task/result encryption' },
        { label: 'Payloads', value: 'Windows, Linux, macOS stagers' },
        { label: 'Capture', value: 'screenshot + webcam loot auto-save' },
        { label: 'Agent intel', value: 'CPU, RAM, GPU, display, disk' },
      ],
      screenshots: [],
    },
    featured: true,
    tags: [
      { label: 'Python', type: 'py' },
      { label: 'security', type: 'sec' },
      { label: 'C2', type: 'sec' },
    ],
  },
  {
    id: 'automotive-security-capstone',
    name: 'Automotive Security Capstone',
    startDate: '2025-01-01',
    endDate: '2025-04-30',
    updatedDate: '2025-04-30',
    href: 'https://github.com/jondmarien/automotive-security-capstone',
    description:
      'RTL-SDR V4 + Raspberry Pi Pico W for real-time automotive RF/NFC security monitoring. Detects jamming, replay attacks, and brute force on wireless car entry. Rich CLI dashboard with session export.',
    linkLabel: 'github ↗',
    moreInfo: {
      role: '4th-year cybersecurity capstone builder',
      status: '2025 capstone proof of concept',
      details:
        'Automotive RF/NFC security monitor using RTL-SDR V4 hardware, Raspberry Pi Pico W, Python signal processing, and a Rich CLI dashboard for real-time evidence presentation.',
      stats: [
        { label: 'Hardware', value: 'RTL-SDR V4 + Raspberry Pi Pico W' },
        { label: 'Signals', value: '315/433 MHz automotive monitoring' },
        { label: 'Detection', value: 'replay, jamming, brute force, injection' },
        { label: 'Validation', value: '>90% target accuracy + 109+ tests' },
        { label: 'Output', value: 'session export + technical evidence views' },
      ],
      screenshots: [],
    },
    media: capstoneMedia,
    featured: true,
    tags: [
      { label: 'Python', type: 'py' },
      { label: 'security', type: 'sec' },
      { label: 'hardware', type: 'web' },
    ],
  },
  {
    id: 'burpcord',
    name: 'Burpcord',
    startDate: '2025-06-01',
    updatedDate: '2026-05-21',
    href: 'https://github.com/jondmarien/Burpcord',
    description:
      'Burp Suite extension for Discord rich presence. Streams live Proxy, Scanner, Intruder, Repeater, and Collaborator activity to your Discord status. Published to the PortSwigger BApp Store.',
    linkLabel: 'bappstore ↗',
    links: [
      { href: 'https://github.com/jondmarien/Burpcord', label: 'github ↗' },
      { href: 'https://portswigger.net/bappstore', label: 'bapp store ↗' },
    ],
    moreInfo: {
      role: 'Builder / maintainer',
      status: 'v2.7.1 · PortSwigger BApp Store',
      details:
        'Burp Suite extension that updates Discord Rich Presence from real-time testing activity across Intercept, Scanner, Proxy, Repeater, Intruder, site map/scope, WebSockets, and Collaborator.',
      stats: [
        { label: 'Platform', value: 'Burp Suite Montoya API' },
        { label: 'Runtime', value: 'Java 21 + Gradle ShadowJar' },
        { label: 'Reliability', value: 'retry backoff + reload RPC button' },
        { label: 'UX', value: 'Settings panel + embedded logs' },
      ],
      screenshots: [],
    },
    featured: true,
    tags: [
      { label: 'Java', type: 'java' },
      { label: 'security', type: 'sec' },
      { label: 'BApp Store', type: 'web' },
    ],
  },
  {
    id: 'health-companion',
    name: 'Health Companion',
    startDate: '2026-02-01',
    updatedDate: '2026-03-01',
    href: 'https://github.com/jondmarien/Health-Companion-Plan',
    description:
      'Personal health app monorepo. Expo Router mobile app (iOS/Android/Web) + Express API + PostgreSQL + Drizzle ORM. pnpm workspace with generated OpenAPI types and React Native client.',
    linkLabel: 'github ↗',
    moreInfo: {
      role: 'Builder',
      status: 'Active personal app',
      details:
        'pnpm workspace for a health companion mobile app and API, with modular Expo Router screens, Express route/service/repository layers, generated OpenAPI clients, and synced health logs.',
      stats: [
        { label: 'Mobile', value: 'Expo Router for iOS/Android/Web' },
        { label: 'API', value: 'Express + Zod contracts' },
        { label: 'Database', value: 'PostgreSQL + Drizzle' },
        { label: 'Offline UX', value: 'MMKV cache + sync endpoints' },
      ],
      screenshots: [],
    },
    tags: [
      { label: 'TypeScript', type: 'ts' },
      { label: 'mobile', type: 'web' },
      { label: 'Expo', type: 'web' },
    ],
  },
  {
    id: 'ctfd-live-scoreboard',
    name: 'CTFd Live Scoreboard',
    startDate: '2026-01-01',
    endDate: '2026-02-15',
    updatedDate: '2026-02-15',
    href: 'https://github.com/jondmarien/ctfd-live-scoreboard',
    description:
      'Real-time scoreboard for the 3-day ISSessions Fantasy CTF 2026 live event — live-polled CTFd, rendered rankings, and ran First Blood Discord webhooks. Repo has since evolved into the full FantasyCTF SPA — see the FantasyCTF project.',
    linkLabel: 'github ↗',
    links: [
      { href: 'https://github.com/jondmarien/ctfd-live-scoreboard', label: 'github ↗' },
      { href: 'https://scoreboard.issessions.ca/fantasy-ctf', label: 'fantasy ctf ↗' },
      { href: 'https://scoreboard.issessions.ca/', label: 'scoreboard ↗' },
    ],
    logo: {
      src: new URL('../../assets/raw/logos/issessions.svg', import.meta.url).href,
      alt: 'ISSessions logo',
    },
    media: ctfdLiveScoreboardMedia,
    moreInfo: {
      role: 'Builder / maintainer',
      status: '3-day live event scoreboard',
      details: [
        'Fantasy-themed live scoreboard for ISSessions Fantasy CTF 2026, with CTFd-backed rankings, quest/challenge views, adventurer stats, First Blood Discord webhooks, and server-side API token proxying. It supported a ',
        { text: '300+ attendee hybrid event', emphasis: 'strong' },
        ' for 3 days and only needed two live patches during the event.',
      ],
      stats: [
        { label: 'Event scale', value: '300+ hybrid attendees' },
        { label: 'Uptime window', value: '3 days live' },
        { label: 'Live maintenance', value: '2 event patches' },
        { label: 'Frontend', value: 'React 19 + TypeScript + Vite 7' },
        { label: 'Data source', value: 'CTFd API via Vercel proxy' },
        { label: 'Refresh', value: '30s polling + server-side cache' },
        { label: 'Events', value: 'First Blood Discord webhook' },
        { label: 'Views', value: 'scoreboard, guilds, adventurers, quests' },
      ],
      screenshots: [],
    },
    tags: [
      { label: 'TypeScript', type: 'ts' },
      { label: 'CTF', type: 'sec' },
    ],
  },
  {
    id: 'memoryanalysis-powershell',
    name: 'MemoryAnalysis.Powershell',
    startDate: '2025-12-01',
    updatedDate: '2026-03-15',
    href: 'https://github.com/jondmarien/MemoryAnalysis.Powershell',
    description:
      'PowerShell module wrapping vol3, pyo3, and .NET for memory dump forensics. Includes a Rust bridge for performance-critical analysis paths.',
    linkLabel: 'github ↗',
    moreInfo: {
      role: 'Builder / maintainer',
      status: 'Production ready core cmdlets',
      details:
        'PowerShell memory forensics module built around Volatility 3 with a Rust/PyO3 bridge, native pipeline support, custom formatting, caching, and performance-focused analysis paths.',
      stats: [
        { label: 'Performance', value: 'LRU cache + parallel processing' },
        { label: 'Module', value: 'PowerShell 7.6+ / .NET 10' },
        { label: 'Bridge', value: 'Rust 1.90+ + PyO3 + Python 3.12' },
        { label: 'Forensics', value: 'Volatility 3 process and DLL analysis' },
        { label: 'Caveat', value: 'Win11 26100 limits network/malware plugins' },
      ],
      screenshots: [],
    },
    media: {
      type: 'image',
      src: '',
      alt: 'MemoryAnalysis.PowerShell forensic analysis preview',
    },
    featured: true,
    tags: [
      { label: 'Rust', type: 'rs' },
      { label: 'security', type: 'sec' },
      { label: 'forensics', type: 'web' },
    ],
  },
  {
    id: 'hemostat',
    name: 'HemoStat',
    startDate: '2025-11-01',
    endDate: '2025-11-15',
    updatedDate: '2025-11-15',
    href: 'https://github.com/jondmarien/HemoStat',
    description:
      'Autonomous Docker container health monitoring system. Canada DevOps Hackathon Toronto, Nov 2025 — Team 1 project.',
    linkLabel: 'github ↗',
    moreInfo: {
      role: 'Team Lead / competitor',
      status: 'Most Impactful Project winner',
      details:
        'Multi-agent container health monitor that detects Docker issues, analyzes root causes with GPT-4/Claude or rule fallback, executes guarded remediation, and sends Slack/dashboard alerts.',
      stats: [
        { label: 'Event', value: 'Canada DevOps Hackathon Toronto' },
        { label: 'Team', value: 'Team 1, 48-hour build' },
        { label: 'Agents', value: 'Monitor, Analyzer, Responder, Alert' },
        { label: 'Messaging', value: 'Redis pub/sub + shared state' },
        { label: 'Dashboard', value: 'Streamlit + Prometheus/Grafana' },
      ],
      screenshots: [],
    },
    tags: [
      { label: 'Python', type: 'py' },
      { label: 'hackathon', type: 'web' },
      { label: 'monitoring', type: 'web' },
    ],
  },
  {
    id: 'tuneflow',
    name: 'TuneFlow',
    startDate: '2025-09-01',
    updatedDate: '2025-10-01',
    href: 'https://github.com/jondmarien/TuneFlow',
    description:
      'YouTube description/chapters/comments parser that auto-generates Spotify, YouTube, SoundCloud, and Apple Music playlists.',
    linkLabel: 'github ↗',
    moreInfo: {
      role: 'Builder',
      status: 'Playable AI playlist utility',
      details:
        'AI-powered playlist generator that parses YouTube descriptions, chapters, and comments, recognizes songs with Gemini/Genkit, and exports playlists to Spotify and regular YouTube playlists.',
      stats: [
        { label: 'Framework', value: 'Next.js + Genkit' },
        { label: 'AI', value: 'Google Gemini song recognition' },
        { label: 'Music APIs', value: 'Spotify + YouTube' },
        { label: 'Cache', value: 'Redis album art/API cache' },
        { label: 'Paused', value: 'SoundCloud integration awaiting API support' },
      ],
      screenshots: [],
    },
    tags: [
      { label: 'TypeScript', type: 'ts' },
      { label: 'music', type: 'web' },
    ],
  },
  {
    id: 'dvulndb',
    name: 'dVulnDB',
    startDate: '2025-07-01',
    updatedDate: '2025-08-01',
    href: 'https://github.com/jondmarien/dVulnDB',
    description:
      'Web3 vulnerability disclosure and bug bounty platform. On-chain vuln registry with structured disclosure flows for security researchers.',
    linkLabel: 'github ↗',
    moreInfo: {
      role: 'Builder',
      status: 'Prototype / concept platform',
      details:
        'Blockchain-powered vulnerability disclosure and bug bounty platform concept with CVSS 4.0/3.0 scoring, wallet-based researcher flows, escrow-style reward ideas, and cyberpunk security tooling.',
      stats: [
        { label: 'Frontend', value: 'Next.js 14 + TypeScript' },
        { label: 'Web3', value: 'Phantom wallet + Solana web3.js' },
        { label: 'Standards', value: 'CVSS 4.0 + 3.0 severity scoring' },
        { label: 'Storage', value: 'IPFS planned for decentralized files' },
      ],
      screenshots: [],
    },
    tags: [
      { label: 'TypeScript', type: 'ts' },
      { label: 'security', type: 'sec' },
      { label: 'Web3', type: 'web' },
    ],
  },
  {
    id: 'contextual',
    name: 'Contextual',
    startDate: '2025-11-15',
    updatedDate: '2025-12-10',
    href: 'https://github.com/jondmarien/contextual-discord',
    description: 'AI-powered GIF picker for Discord. Reads conversation context and suggests the perfect reaction GIF.',
    linkLabel: 'github ↗',
    moreInfo: {
      role: 'Builder',
      status: 'Plugin prototype',
      details:
        'Natural-language GIF search for Discord through a Vencord plugin, backed by semantic search with a keyword fallback and a privacy-focused no-tracking design.',
      stats: [
        { label: 'Frontend', value: 'TypeScript + React Vencord plugin' },
        { label: 'Backend', value: 'FastAPI + Python' },
        { label: 'AI search', value: 'Sentence Transformers + Qdrant' },
        { label: 'Fallback', value: 'hybrid semantic + keyword search' },
      ],
      screenshots: [],
    },
    tags: [
      { label: 'Python', type: 'py' },
      { label: 'AI', type: 'web' },
      { label: 'Discord', type: 'web' },
    ],
  },
  {
    id: 'aoc-2025',
    name: 'Advent of Code 2025',
    startDate: '2025-12-01',
    endDate: '2025-12-25',
    updatedDate: '2025-12-25',
    href: 'https://github.com/jondmarien/AoC-2025',
    description: 'AoC 2025 solutions written in Go — language learning through competitive algorithmic puzzles.',
    linkLabel: 'github ↗',
    tags: [{ label: 'Go', type: 'go' }],
  },
  {
    id: 'orca-discord-presence',
    name: 'Rich Presence for Discord',
    startDate: '2026-09-01',
    updatedDate: '2026-12-15',
    href: 'https://github.com/jondmarien/orca-discord-presence',
    description:
      'Orca plugin that shows live coding agent activity in Discord: workspace, branch, and agent state, with every field opt-in. 270 installs from the Orca plugin marketplace.',
    linkLabel: 'plugin ↗',
    links: [
      { href: 'https://github.com/jondmarien/orca-discord-presence', label: 'github ↗' },
      { href: 'https://orca.dev/plugins/jondmarien/orca-discord-presence', label: 'plugin listing ↗' },
    ],
    moreInfo: {
      role: 'Builder / maintainer',
      status: 'Published · 270 installs',
      details:
        'Discord Rich Presence plugin for Orca, feature-detecting host APIs so it keeps working across host releases. Every field is opt-in: nothing about a workspace leaves the machine unless the user enables it.',
      stats: [
        { label: 'Installs', value: '270' },
        { label: 'Runtime', value: 'TypeScript + Bun worker' },
        { label: 'Privacy', value: 'every field opt-in' },
        { label: 'Compatibility', value: 'feature-detected host APIs' },
      ],
      screenshots: [],
    },
    tags: [
      { label: 'TypeScript', type: 'ts' },
      { label: 'Discord', type: 'web' },
      { label: 'plugin', type: 'web' },
    ],
  },
  {
    id: 'ai-ugc-pipeline',
    name: 'AI-UGC Pipeline',
    startDate: '2026-06-01',
    updatedDate: '2026-12-23',
    href: 'https://github.com/jondmarien/ai-ugc-pipeline',
    description:
      'Pipeline that turns researched security topics into image carousels and narrated video for short-form social, with a human approval gate before anything publishes.',
    linkLabel: 'github ↗',
    links: [
      { href: 'https://github.com/jondmarien/ai-ugc-pipeline', label: 'github ↗' },
      { href: 'https://aiugc.chron0.tech', label: 'aiugc.chron0.tech ↗' },
    ],
    moreInfo: {
      role: 'Builder',
      status: 'Active',
      details: [
        'Turns researched security topics into image carousels and narrated video. Rendering is programmatic (Remotion + Playwright), and every draft waits for ',
        { text: 'human approval before publishing', emphasis: 'strong' },
        ' so nothing ships unchecked.',
      ],
      stats: [
        { label: 'Rendering', value: 'Remotion + Playwright' },
        { label: 'Output', value: 'image carousels + narrated video' },
        { label: 'Guardrail', value: 'human approval gate' },
        { label: 'Topic source', value: 'researched security threats' },
      ],
      screenshots: [],
    },
    tags: [
      { label: 'TypeScript', type: 'ts' },
      { label: 'React', type: 'web' },
      { label: 'automation', type: 'web' },
    ],
  },
  {
    id: 'lacedja-fish-map',
    name: 'Lac Edja Fish Map',
    startDate: '2026-06-01',
    updatedDate: '2026-09-22',
    href: 'https://github.com/jondmarien/LacEdja-FishMap',
    description:
      'Installable map app for a family fishing lake: log catches by location, upload photos, and browse offline map tiles.',
    linkLabel: 'edja.chron0.tech ↗',
    links: [
      { href: 'https://github.com/jondmarien/LacEdja-FishMap', label: 'github ↗' },
      { href: 'https://edja.chron0.tech', label: 'edja.chron0.tech ↗' },
    ],
    moreInfo: {
      role: 'Builder',
      status: 'Live',
      details:
        'Seasonal fish map for Lac Edja, Quebec. Catches are logged against map coordinates with photos attached, and the app is installable with offline map tiles for spots without signal.',
      stats: [
        { label: 'Map', value: 'MapLibre + offline tiles' },
        { label: 'Runtime', value: 'Bun + Vite + Vercel serverless' },
        { label: 'Data', value: 'PostgreSQL' },
        { label: 'Install', value: 'PWA' },
      ],
      screenshots: [],
    },
    tags: [
      { label: 'TypeScript', type: 'ts' },
      { label: 'React', type: 'web' },
      { label: 'maps', type: 'web' },
    ],
  },
  {
    id: 'gh-oauth-helper',
    name: 'GitHub OAuth Helper',
    startDate: '2025-05-01',
    endDate: '2025-06-18',
    updatedDate: '2025-06-18',
    href: 'https://github.com/jondmarien/gh-oauth-helper',
    description:
      'Python library and CLI for GitHub OAuth flows, with CSRF state checks and no secrets in code.',
    linkLabel: 'github ↗',
    moreInfo: {
      role: 'Builder',
      status: 'Published library + CLI',
      details:
        'A Python library and command-line tool that walks the GitHub OAuth device and web flows, validating state on every callback so a CSRF attempt cannot complete a grant. Credentials come from the environment, never from source.',
      stats: [
        { label: 'Language', value: 'Python' },
        { label: 'Surfaces', value: 'library + CLI' },
        { label: 'Guardrail', value: 'CSRF state validation' },
        { label: 'Secrets', value: 'env only, none in code' },
      ],
      screenshots: [],
    },
    tags: [
      { label: 'Python', type: 'py' },
      { label: 'security', type: 'sec' },
      { label: 'OAuth', type: 'web' },
    ],
  },
];

export const projects = [...projectEntries].sort((firstProject, secondProject) => {
  const firstOrder = getProjectOrder(firstProject);
  const secondOrder = getProjectOrder(secondProject);

  return firstOrder - secondOrder;
});

export function sortProjects(projectsToSort, sortMode = 'default') {
  return [...projectsToSort].sort((firstProject, secondProject) => {
    switch (sortMode) {
      case 'impressive':
        return compareProjectOrder(firstProject, secondProject, impressiveProjectOrder);
      case 'date-desc':
        return compareProjectDates(secondProject, firstProject) || compareProjectOrder(firstProject, secondProject);
      case 'date-asc':
        return compareProjectDates(firstProject, secondProject) || compareProjectOrder(firstProject, secondProject);
      case 'alpha-asc':
        return compareProjectNames(firstProject, secondProject) || compareProjectOrder(firstProject, secondProject);
      case 'alpha-desc':
        return compareProjectNames(secondProject, firstProject) || compareProjectOrder(firstProject, secondProject);
      case 'default':
      default:
        return compareProjectOrder(firstProject, secondProject);
    }
  });
}

function getProjectOrder(project) {
  if (project.featured) {
    const featuredIndex = featuredProjectOrder.indexOf(project.id);
    return featuredIndex === -1 ? 100 : featuredIndex;
  }

  const archiveIndex = archiveProjectOrder.indexOf(project.id);
  return archiveIndex === -1 ? 200 : 100 + archiveIndex;
}

function compareProjectOrder(firstProject, secondProject, order = null) {
  if (!order) {
    return getProjectOrder(firstProject) - getProjectOrder(secondProject);
  }

  const firstIndex = getOrderIndex(firstProject, order);
  const secondIndex = getOrderIndex(secondProject, order);

  return firstIndex - secondIndex || compareProjectOrder(firstProject, secondProject);
}

function getOrderIndex(project, order) {
  const index = order.indexOf(project.id);
  return index === -1 ? Number.MAX_SAFE_INTEGER : index;
}

function compareProjectDates(firstProject, secondProject) {
  return getProjectSortDate(firstProject).localeCompare(getProjectSortDate(secondProject));
}

function getProjectSortDate(project) {
  return project.updatedDate ?? project.endDate ?? project.startDate ?? '';
}

function compareProjectNames(firstProject, secondProject) {
  return firstProject.name.localeCompare(secondProject.name, undefined, { sensitivity: 'base' });
}
