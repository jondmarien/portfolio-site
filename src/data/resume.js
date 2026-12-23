// Content mirrors the December 2026 resume set (AppSec, Software Engineering, Software
// Engineering + Leadership, Penetration Testing) and the projects sheet. Keep numbers,
// dates, and titles exactly as they appear there.
export const resume = {
  name: 'Jon Marien',
  lastUpdated: '2026-12-22',
  tagline:
    'Application security engineer and CTO at D-Sports: I build the product, then threat model and pentest it.',
  // The PDFs carry a phone number. The public site publishes email and social links only.
  contact: [
    { id: 'email', label: 'email', text: 'jon@chron0.tech', href: 'mailto:jon@chron0.tech' },
    {
      id: 'linkedin',
      label: 'linkedin',
      text: 'linkedin.com/in/jondmarien',
      href: 'https://linkedin.com/in/jondmarien',
    },
    { id: 'github', label: 'github', text: 'github.com/jondmarien', href: 'https://github.com/jondmarien' },
    { id: 'site', label: 'site', text: 'chron0.tech', href: 'https://www.chron0.tech' },
  ],
  pdfDownload: {
    label: 'download pdf',
    href: '/resume/Jon_Marien_Resume.pdf',
  },
  tracks: [
    {
      id: 'appsec',
      label: 'appsec',
      tagline:
        'Application security across a live web and React Native platform: threat model the feature, pentest the auth and APIs, then ship the fix in the same codebase.',
      pdf: {
        href: '/resume/Jon_Marien_Resume.pdf',
        label: 'appsec pdf',
        meta: '1 page · dec 2026',
      },
      highlights: [
        { value: '840', label: 'merged pull requests' },
        { value: '66%', label: 'of backend commits' },
        { value: '18,000+', label: 'tests gating CI' },
        { value: '23', label: 'audit findings fixed in one PR' },
      ],
      skills: [
        {
          id: 'application-security',
          label: 'Application Security',
          items: [
            'Threat Modeling',
            'Penetration Testing',
            'Web and API Security',
            'Code Review',
            'OWASP Top 10',
            'DevSecOps',
          ],
        },
        {
          id: 'security-tools',
          label: 'Security Tools',
          items: ['Burp Suite', 'Metasploit', 'Wireshark', 'Ghidra', 'Volatility', 'Infisical'],
        },
        {
          id: 'languages',
          label: 'Languages',
          items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL', 'Bash', 'PowerShell', 'Rust', 'Go'],
        },
        {
          id: 'development',
          label: 'Development',
          items: [
            'React',
            'React Native',
            'Next.js',
            'Node.js',
            'FastAPI',
            'PostgreSQL',
            'Docker',
            'GitHub Actions',
            'CI/CD',
            'Linux',
          ],
        },
      ],
    },
    {
      id: 'software',
      label: 'software',
      tagline:
        'Founding engineer and CTO shipping a web and React Native platform: 840 merged pull requests, 24 custom Expo native modules, and CI that runs 18,000+ tests.',
      pdf: {
        href: '/resume/Jon_Marien_Resume_Software_Engineering.pdf',
        label: 'software eng pdf',
        meta: '1 page · dec 2026',
      },
      highlights: [
        { value: '840', label: 'merged pull requests' },
        { value: '24', label: 'custom Expo native modules' },
        { value: '18,000+', label: 'tests gating CI' },
        { value: '28,400', label: 'requests at BearHacks 2026' },
      ],
      skills: [
        {
          id: 'languages',
          label: 'Languages',
          items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'Swift', 'Kotlin', 'SQL', 'Bash', 'Rust', 'Go'],
        },
        {
          id: 'frontend-mobile',
          label: 'Frontend and Mobile',
          items: ['React', 'React Native', 'Expo', 'Next.js', 'Tailwind CSS', 'WidgetKit', 'ActivityKit', 'Jetpack Glance'],
        },
        {
          id: 'backend-data',
          label: 'Backend and Data',
          items: ['Node.js', 'FastAPI', 'REST APIs', 'OpenAPI', 'PostgreSQL', 'Prisma', 'MongoDB', 'Supabase', 'Redis'],
        },
        {
          id: 'testing-devops',
          label: 'Testing and DevOps',
          items: [
            'Jest',
            'Pytest',
            'GitHub Actions',
            'CI/CD',
            'Docker',
            'Traefik',
            'Vercel',
            'Cloudflare',
            'Sentry',
            'Linux',
            'Git',
          ],
        },
      ],
    },
    {
      id: 'pentest',
      label: 'pentest',
      tagline:
        'Web and API penetration testing against systems I also build: Burp Suite, the OWASP Top 10, and a 22-challenge CTF I designed, hardened, and hosted myself.',
      pdf: {
        href: '/resume/Jon_Marien_Resume_Penetration_Testing.pdf',
        label: 'pentest pdf',
        meta: '1 page · dec 2026',
      },
      highlights: [
        { value: '22', label: 'CTF challenges designed' },
        { value: '2', label: 'CVE exploit writeups' },
        { value: '90%+', label: 'simulated attack detection' },
        { value: '23', label: 'audit findings fixed in one PR' },
      ],
      skills: [
        {
          id: 'penetration-testing',
          label: 'Penetration Testing',
          items: [
            'Web Application and API Testing',
            'Threat Modeling',
            'OWASP Top 10',
            'SQL Injection',
            'XSS',
            'SSRF',
          ],
        },
        {
          id: 'security-tools',
          label: 'Security Tools',
          items: ['Burp Suite', 'Metasploit', 'Hydra', 'Wireshark', 'Ghidra', 'Volatility'],
        },
        {
          id: 'scripting-languages',
          label: 'Scripting and Languages',
          items: ['Python', 'Bash', 'PowerShell', 'Java', 'TypeScript', 'JavaScript', 'SQL', 'Rust', 'Go'],
        },
        {
          id: 'platforms',
          label: 'Platforms',
          items: ['Linux', 'Docker', 'GitHub Actions', 'CI/CD', 'FastAPI', 'Node.js', 'React'],
        },
      ],
    },
    {
      id: 'leadership',
      label: 'leadership',
      tagline:
        'Engineering leadership plus security ownership: CTO at D-Sports, Dev Lead for BearHacks 2026, and coordinator for a 1,300+ member security club.',
      pdf: {
        href: '/resume/Jon_Marien_Resume_Software_Engineering_Leadership.pdf',
        label: 'swe + leadership pdf',
        meta: '1 page · dec 2026',
      },
      highlights: [
        { value: '200+', label: 'hackers led at BearHacks 2026' },
        { value: '1,300+', label: 'security club members' },
        { value: '840', label: 'merged pull requests' },
        { value: '3 hours', label: 'broadcast post-production, from 5 days' },
      ],
      skills: [
        {
          id: 'languages',
          label: 'Languages',
          items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'Swift', 'Kotlin', 'SQL', 'Bash', 'PowerShell', 'Rust', 'Go'],
        },
        {
          id: 'frontend-mobile',
          label: 'Frontend and Mobile',
          items: ['React', 'React Native', 'Expo', 'Next.js', 'Tailwind CSS'],
        },
        {
          id: 'backend-data',
          label: 'Backend and Data',
          items: ['Node.js', 'FastAPI', 'REST APIs', 'OpenAPI', 'PostgreSQL', 'Prisma', 'MongoDB', 'Supabase'],
        },
        {
          id: 'security',
          label: 'Security',
          items: [
            'Threat Modeling',
            'Penetration Testing',
            'Burp Suite',
            'OWASP Top 10',
            'Code Review',
            'Secrets Management',
          ],
        },
        {
          id: 'testing-devops',
          label: 'Testing and DevOps',
          items: ['Jest', 'Pytest', 'GitHub Actions', 'CI/CD', 'Docker', 'Vercel', 'Sentry', 'Linux'],
        },
      ],
    },
  ],
  experience: [
    {
      id: 'd-sports',
      organization: 'D-Sports | Transforming the Digital Sports Fan Landscape',
      href: 'https://d-sports.org',
      dateRange: { start: 'May 2025', end: 'Present' },
      roles: [
        {
          id: 'd-sports-cto',
          title: 'Lead Software Engineer, Full-Stack & Security (CTO)',
          dateRange: { start: 'Oct 2025', end: 'Present' },
          location: 'Remote',
          bullets: [
            [
              'Set technical direction and lead engineering across web, mobile, and infrastructure; recruit, mentor, and review engineers.',
            ],
            [
              'Wrote ',
              { text: '66% of the backend and 77% of the React Native app', emphasis: 'strong' },
              ' by commits, with ',
              { text: '840 merged pull requests', emphasis: 'strong' },
              '.',
            ],
            [
              'Built ',
              { text: '24 custom Expo native modules', emphasis: 'strong' },
              ' in Swift and Kotlin, plus 20+ config plugins, for iOS Live Activities and App Clips, Android Live Updates, home screen widgets, Apple and Google Wallet passes, and NFC check-in.',
            ],
            [
              { text: 'Threat model new features', emphasis: 'strong' },
              ', then penetration test auth, sessions, and REST APIs with Burp Suite and fix the findings.',
            ],
            [
              'Built authentication, authorization, and wallet API paths, and integrated payment, banking, and league data webhooks (RevenueCat, Plaid) with managed secrets.',
            ],
            [
              'Own GitHub Actions CI/CD running ',
              { text: '18,000+ automated tests', emphasis: 'strong' },
              ' (Jest, Bun), with type, API, and OpenAPI checks on every pull request and gated Prisma migrations.',
            ],
          ],
        },
        {
          id: 'd-sports-pm',
          title: 'Senior Project Manager',
          dateRange: { start: 'Jul 2025', end: 'Oct 2025' },
          location: 'Remote',
          bullets: [
            ['Turned company goals into project plans and weekly assignments for developers, designers, and business leads.'],
            [
              'Halved security bug fix time by adding ',
              { text: 'dependency (SCA), secret, and OWASP checks', emphasis: 'strong' },
              ' to every pull request.',
            ],
          ],
        },
        {
          id: 'd-sports-founding',
          title: 'Full Stack Security Software Engineer',
          dateRange: { start: 'May 2025', end: 'Oct 2025' },
          location: 'Remote',
          bullets: [
            [
              'Built the React and Next.js progressive web app and the React Native (Expo) mobile app from scratch as ',
              { text: 'founding engineer', emphasis: 'strong' },
              ', and co-built the wallet SDK with the lead developer.',
            ],
          ],
        },
      ],
    },
    {
      id: 'hackalyst',
      organization: 'Hackalyst | Helping Sponsors Connect with Hackathons',
      href: 'https://hackalyst.com',
      dateRange: { start: 'Jun 2025', end: 'Apr 2026' },
      roles: [
        {
          id: 'hackalyst-security-lead',
          title: 'Lead Security Engineer (Pro Bono)',
          location: 'Mississauga, ON',
          bullets: [
            [
              'Co-built a platform matching sponsors with hackathons on React, FastAPI, and MongoDB, then secured it by ',
              { text: 'enforcing authentication at every service boundary', emphasis: 'strong' },
              '.',
            ],
            [
              'Cut vulnerability remediation time ',
              { text: '80%', emphasis: 'strong' },
              ' by moving hardcoded credentials into automated secrets management; added container scanning, dependency audits, and staged deployment gates to CI/CD.',
            ],
          ],
        },
      ],
    },
  ],
  leadership: [
    {
      id: 'bearhacks',
      organization: 'BearHacks, Sheridan College Hackathon',
      dateRange: { start: 'Feb 2025', end: 'Present' },
      role: 'Co-Chair, Dev Lead & Core Organizer',
      location: 'Mississauga, ON',
      bullets: [
        [
          { text: "Co-chaired Sheridan's first hybrid hackathon", emphasis: 'strong' },
          ' in 2025, organized in under 4 weeks.',
        ],
        [
          'Led development in 2026 for ',
          { text: '200+ hackers', emphasis: 'strong' },
          '; built the FastAPI and Supabase backend that served 28,400 requests over the event weekend.',
        ],
      ],
      crossLink: '#community',
    },
    {
      id: 'issessions',
      organization: 'ISSessions, InfoSec Club at Sheridan College',
      dateRange: { start: 'Apr 2024', end: 'Apr 2026' },
      role: 'Club Coordinator and Executive Producer (Volunteer)',
      location: 'Oakville, ON',
      bullets: [
        [
          'Ran joint events for a ',
          { text: '1,300+ member', emphasis: 'strong' },
          ' security club and cut broadcast post-production from 5 days to 3 hours.',
        ],
        [
          'Designed ',
          { text: '22 CTF challenges', emphasis: 'strong' },
          ' across 6 categories for the 2026 Fantasy CTF, and represented the club at intercollegiate forums.',
        ],
      ],
      crossLink: '#community',
    },
  ],
  securityProjects: [
    {
      id: 'burpcord',
      title: 'Burpcord',
      href: 'https://github.com/jondmarien/Burpcord',
      dateRange: { start: 'Jun 2025', end: 'Present' },
      stack: 'Java · Burp Suite Montoya API',
      bullets: [
        [
          'Built and published an open-source Burp Suite extension in the ',
          { text: 'PortSwigger BApp Store', emphasis: 'strong' },
          ' that shows live Proxy, Scanner, Intruder, Repeater, and Collaborator activity in Discord.',
        ],
      ],
      crossLink: '#projects',
    },
    {
      id: 'datathon-check-in',
      title: 'Sheridan Datathon Check-In App',
      dateRange: { start: 'Oct 2026', end: 'Oct 2026' },
      stack: 'Next.js · TypeScript · Supabase',
      bullets: [
        [
          'Fixed ',
          { text: 'all 23 findings from a security audit', emphasis: 'strong' },
          ' in one merged pull request, including an open redirect, a spoofable rate limit, and role grants that skipped email verification; moved the app to a nonce-based Content Security Policy.',
        ],
      ],
      crossLink: '#projects',
    },
    {
      id: 'fantasy-ctf',
      title: 'Fantasy CTF',
      href: 'https://ctf.chron0.tech',
      dateRange: { start: 'Dec 2025', end: 'May 2026' },
      stack: 'Python · Docker · Traefik · React',
      bullets: [
        [
          'Designed ',
          { text: '22 challenges across 6 categories', emphasis: 'strong' },
          ', including AES-CBC bit-flipping, RSA attacks, reverse engineering, OSINT, and LLM prompt injection; hardened hosting with isolated Docker networks, API allowlists, rate limiting, and HMAC-verified webhooks.',
        ],
      ],
      crossLink: '#projects',
    },
    {
      id: 'security-writeups',
      title: 'Security Writeups and Labs',
      href: 'https://quartz.chron0.tech',
      dateRange: { start: 'Jan 2023', end: 'Present' },
      stack: 'PortSwigger · TryHackMe · Hack The Box',
      bullets: [
        [
          'Practice SQL injection, XSS, SSRF, access control, and business logic flaws in PortSwigger labs; publish exploit analyses of ',
          { text: 'CVE-2024-11477 (7-Zip)', emphasis: 'strong' },
          ' and ',
          { text: 'CVE-2023-27350 (PaperCut)', emphasis: 'strong' },
          ', plus full attack walkthroughs from reconnaissance to privilege escalation.',
        ],
      ],
      crossLink: '#security',
      crossLinkLabel: 'see security research →',
    },
    {
      id: 'nexus-c2',
      title: 'Nexus C2',
      dateRange: { start: 'Sep 2025', end: 'Feb 2026' },
      stack: 'Python',
      bullets: [
        [
          'Built an educational command and control (C2) lab with ',
          { text: 'encrypted agent tasking, token authentication, and rate limiting', emphasis: 'strong' },
          '.',
        ],
      ],
      crossLink: '#projects',
    },
    {
      id: 'memoryanalysis-powershell',
      title: 'MemoryAnalysis.PowerShell',
      href: 'https://github.com/jondmarien/MemoryAnalysis.Powershell',
      dateRange: { start: 'Dec 2025', end: 'Mar 2026' },
      stack: 'Rust · C# · Volatility 3',
      bullets: [['Built a PowerShell module for memory-dump forensics, with a Rust bridge to Volatility 3.']],
      crossLink: '#projects',
    },
    {
      id: 'automotive-security-monitor',
      title: 'Automotive Security Monitor',
      href: 'https://github.com/jondmarien/automotive-security-capstone',
      dateRange: { start: 'Jan 2025', end: 'Apr 2025' },
      stack: 'Python · RTL-SDR · Raspberry Pi Pico W',
      bullets: [
        [
          'Built a capstone that detects jamming, replay, and brute-force attacks on keyless car entry (',
          { text: '90%+ on simulated attacks', emphasis: 'strong' },
          ').',
        ],
      ],
      crossLink: '#projects',
    },
  ],
  softwareProjects: [
    {
      id: 'bearhacks-platform',
      title: 'BearHacks Platform',
      href: 'https://github.com/jondmarien/bearhacks-backend',
      dateRange: { start: 'Jan 2026', end: 'Apr 2026' },
      stack: 'Python · FastAPI · Supabase · Next.js',
      bullets: [
        [
          'Architected the backend for a ',
          { text: '200+ participant hackathon', emphasis: 'strong' },
          ': authentication, QR claiming, admin tools, and Apple and Google Wallet passes. Served 28,400 requests over the event weekend, including 200+ live food orders.',
        ],
      ],
      crossLink: '#projects',
    },
    {
      id: 'open-source-contributions',
      title: 'Open Source Contributions',
      dateRange: { start: 'Jul 2026', end: 'Present' },
      stack: 'Rust · Python · TypeScript',
      bullets: [
        [
          'Merged ',
          { text: '15 pull requests into 6 third-party projects', emphasis: 'strong' },
          ', including features and fixes for YASB (5,900+ GitHub stars) and TokenSave (800+), and Windows support for a Stream Deck plugin.',
        ],
      ],
    },
    {
      id: 'orca-discord-presence',
      title: 'Rich Presence for Discord (Orca Plugin)',
      href: 'https://github.com/jondmarien/orca-discord-presence',
      dateRange: { start: 'Sep 2026', end: 'Present' },
      stack: 'TypeScript · Bun',
      bullets: [
        [
          'Built and published a plugin (',
          { text: '270 installs', emphasis: 'strong' },
          ') that shows live coding agent activity in Discord, with every field opt-in.',
        ],
      ],
      crossLink: '#projects',
    },
    {
      id: 'link-shortener',
      title: 'Link Shortener',
      href: 'https://github.com/jondmarien/linkcoder',
      dateRange: { start: 'Apr 2026', end: 'Apr 2026' },
      stack: 'TypeScript · Cloudflare Workers · Hono · D1 · Drizzle',
      bullets: [
        [
          'Built an edge-hosted service with cached redirects, passwordless login, click analytics, and abuse controls: automated link scanning, nightly rescans, rate limits, and an admin review queue.',
        ],
      ],
      crossLink: '#projects',
    },
    {
      id: 'ai-ugc-pipeline',
      title: 'AI-UGC Pipeline',
      href: 'https://github.com/jondmarien/ai-ugc-pipeline',
      dateRange: { start: 'Jun 2026', end: 'Present' },
      stack: 'TypeScript · React · Remotion · Playwright',
      bullets: [
        [
          'Built a pipeline that turns researched security topics into image carousels and narrated video, with ',
          { text: 'human approval before publishing', emphasis: 'strong' },
          '.',
        ],
      ],
      crossLink: '#projects',
    },
    {
      id: 'lacedja-fish-map',
      title: 'Lac Edja Fish Map',
      href: 'https://github.com/jondmarien/LacEdja-FishMap',
      dateRange: { start: 'Jun 2026', end: 'Present' },
      stack: 'TypeScript · React · MapLibre · PostgreSQL',
      bullets: [
        ['Built an installable map app for a family to log catches by location, with photo upload and offline map tiles.'],
      ],
      crossLink: '#projects',
    },
    {
      id: 'github-oauth-helper',
      title: 'GitHub OAuth Helper',
      href: 'https://github.com/jondmarien/gh-oauth-helper',
      dateRange: { start: 'May 2025', end: 'May 2025' },
      stack: 'Python',
      bullets: [
        ['Built a Python library and command-line tool for GitHub OAuth flows, with CSRF state checks and no secrets in code.'],
      ],
    },
  ],
  certifications: [
    {
      id: 'bscp',
      name: 'Burp Suite Certified Practitioner (BSCP)',
      status: 'in-progress',
      statusLabel: 'in progress',
      meta: 'expected Feb 2027',
    },
  ],
  awards: [
    {
      id: 'canada-devops-hackathon',
      name: 'Most Impactful Project, Canada DevOps Hackathon',
      meta: 'Nov 2025 · Docker container health monitor',
    },
  ],
  education: [
    {
      id: 'sheridan',
      school: 'Sheridan College - Institute of Technology, Oakville, Canada',
      dateRange: { start: '2021', end: 'Dec 2025' },
      degree: 'Honours Bachelor of Information Sciences (Cyber Security)',
      certificate: 'Undergraduate Certificate in Resilience, Ethics, & Adaptation',
    },
  ],
};

export const resumeTracks = resume.tracks;
