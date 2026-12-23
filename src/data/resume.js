export const resume = {
  lastUpdated: '2026-12-22',
  tagline:
    'Full-stack engineer and application security lead; CTO at D-Sports. I build the product, then threat model and penetration test it.',
  pdfDownload: {
    label: 'download pdf',
    href: '/resume/Jon_Marien_Resume.pdf',
  },
  defaultTrackId: 'appsec',
  tracks: [
    {
      id: 'appsec',
      label: 'appsec',
      title: 'Application Security',
      summary:
        'Leads engineering and application security on a live web and mobile platform. Threat models the feature, tests it with Burp Suite, then fixes the finding in the same codebase.',
      pdf: {
        href: '/resume/Jon_Marien_Resume.pdf',
        fileName: 'Jon_Marien_Resume.pdf',
        label: 'application security resume',
      },
      stats: [
        { label: 'audit findings fixed', value: '23' },
        { label: 'merged pull requests', value: '840' },
        { label: 'tests gated in CI', value: '18,000+' },
        { label: 'remediation time cut', value: '80%' },
      ],
      focus: [
        'Threat models new features, then penetration tests authentication, sessions, and REST APIs with Burp Suite and fixes the findings.',
        'Enforces authorization on API and wallet paths, secures RevenueCat and Plaid webhooks, and keeps credentials out of source with Infisical.',
        'Gates every pull request on dependency (SCA), secret, and OWASP checks, which halved security bug fix time.',
        'Fixed all 23 findings from the Sheridan Datathon audit in one merged pull request, including an open redirect and a spoofable rate limit.',
      ],
    },
    {
      id: 'software',
      label: 'software',
      title: 'Software Engineering',
      summary:
        'Founding engineer on a sports-tech platform: Next.js and React Native from scratch, 24 custom Expo native modules, and CI that runs 18,000+ tests on every pull request.',
      pdf: {
        href: '/resume/Jon_Marien_Resume_Software_Engineering.pdf',
        fileName: 'Jon_Marien_Resume_Software_Engineering.pdf',
        label: 'software engineering resume',
      },
      stats: [
        { label: 'merged pull requests', value: '840' },
        { label: 'backend commits written', value: '66%' },
        { label: 'React Native commits written', value: '77%' },
        { label: 'Expo native modules', value: '24' },
      ],
      focus: [
        'Wrote 66% of the backend and 77% of the React Native app by commits across 840 merged pull requests.',
        'Built 24 custom Expo native modules in Swift and Kotlin, plus 20+ config plugins, for Live Activities, App Clips, widgets, Wallet passes, and NFC check-in.',
        'Built authentication, authorization, and wallet API paths, and integrated payment, banking, and league data webhooks with managed secrets.',
        'Owns GitHub Actions CI/CD with type, API, OpenAPI, and gated Prisma migration checks on every pull request.',
      ],
    },
    {
      id: 'pentest',
      label: 'pentest',
      title: 'Penetration Testing',
      summary:
        'Offensive work on systems I also have to defend: Burp Suite against a live platform, self-hosted CTFs, and published exploit analyses for real CVEs.',
      pdf: {
        href: '/resume/Jon_Marien_Resume_Penetration_Testing.pdf',
        fileName: 'Jon_Marien_Resume_Penetration_Testing.pdf',
        label: 'penetration testing resume',
      },
      stats: [
        { label: 'CTF challenges designed', value: '22' },
        { label: 'CVE analyses published', value: '2' },
        { label: 'audit findings fixed', value: '23' },
        { label: 'capstone detection rate', value: '90%+' },
      ],
      focus: [
        'Penetration tests authentication, sessions, and REST APIs with Burp Suite on a live web and mobile platform.',
        'Practice SQL injection, XSS, SSRF, access control, and business logic flaws in PortSwigger labs, plus TryHackMe and Hack The Box.',
        'Designed 22 CTF challenges across 6 categories, including AES-CBC bit-flipping, RSA attacks, reverse engineering, OSINT, and LLM prompt injection.',
        'Published exploit analyses of CVE-2024-11477 (7-Zip) and CVE-2023-27350 (PaperCut), from reconnaissance through privilege escalation.',
      ],
    },
    {
      id: 'leadership',
      label: 'leadership',
      title: 'Engineering Leadership',
      summary:
        'Sets technical direction, recruits and mentors engineers, and runs the community work around it: hackathon organizing, a 1,300+ member security club, and event infrastructure.',
      pdf: {
        href: '/resume/Jon_Marien_Resume_Software_Engineering_Leadership.pdf',
        fileName: 'Jon_Marien_Resume_Software_Engineering_Leadership.pdf',
        label: 'software engineering and leadership resume',
      },
      stats: [
        { label: 'club members supported', value: '1,300+' },
        { label: 'hackers served in 2026', value: '200+' },
        { label: 'event weekend requests', value: '28,400' },
        { label: 'post-production time cut', value: '5d → 3h' },
      ],
      focus: [
        'Sets technical direction and leads engineering across web, mobile, and infrastructure; recruits, mentors, and reviews engineers.',
        'Turned company goals into project plans and weekly assignments for developers, designers, and business leads as Senior Project Manager.',
        'Co-chaired Sheridan’s first hybrid hackathon in under 4 weeks, then led development in 2026 for 200+ hackers.',
        'Coordinated a 1,300+ member security club and produced its broadcasts, cutting post-production from 5 days to 3 hours per session.',
      ],
    },
  ],
  experience: [
    {
      id: 'd-sports',
      organization: 'D-Sports',
      href: 'https://d-sports.org',
      dateRange: { start: 'May 2025', end: 'Present' },
      roles: [
        {
          id: 'd-sports-lead-swe-security',
          title: 'Lead Software Engineer, Full-Stack & Security (CTO)',
          dateRange: { start: 'Oct 2025', end: 'Present' },
          location: 'Remote; Ave Maria, Florida, USA',
          bullets: [
            [
              { text: 'Set technical direction and lead engineering', emphasis: 'strong' },
              ' across web, mobile, and infrastructure; recruit, mentor, and review engineers.',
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
              'Built authentication, authorization, and wallet API paths, and integrated payment, banking, and league data webhooks (RevenueCat, Plaid) with managed secrets, ',
              { text: 'keeping credentials out of source code', emphasis: 'strong' },
              '.',
            ],
            [
              { text: 'Threat model new features', emphasis: 'strong' },
              ', then ',
              { text: 'penetration test auth, sessions, and REST APIs with Burp Suite', emphasis: 'strong' },
              ' and fix the findings.',
            ],
            [
              'Own GitHub Actions CI/CD running ',
              { text: '18,000+ automated tests', emphasis: 'strong' },
              ' (Jest, Bun), with type, API, OpenAPI, and gated Prisma migration checks on every pull request.',
            ],
          ],
        },
        {
          id: 'd-sports-senior-pm',
          title: 'Senior Project Manager',
          dateRange: { start: 'Jul 2025', end: 'Oct 2025' },
          bullets: [
            [
              'Turned company goals into project plans and weekly assignments',
              ' for developers, designers, and business leads.',
            ],
            [
              'Halved security bug fix time',
              ' by adding dependency (SCA), secret, and OWASP checks to every pull request.',
            ],
          ],
        },
        {
          id: 'd-sports-founding-engineer',
          title: 'Full Stack Security Software Engineer',
          dateRange: { start: 'May 2025', end: 'Oct 2025' },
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
      organization: 'Hackalyst',
      href: 'https://hackalyst.com',
      dateRange: { start: 'Jun 2025', end: 'Apr 2026' },
      roles: [
        {
          id: 'hackalyst-lead-security-engineer',
          title: 'Lead Security Engineer — Pro Bono',
          location: 'Mississauga, ON, CA',
          bullets: [
            [
              'Co-built a platform matching sponsors with hackathons',
              ' using React, FastAPI, and MongoDB, with GitHub Actions pipelines for container scanning, dependency audits, and staged deployment gates.',
            ],
            [
              'Secured the platform by ',
              { text: 'enforcing authentication at every service boundary', emphasis: 'strong' },
              '.',
            ],
            [
              'Cut vulnerability remediation time ',
              { text: '80%', emphasis: 'strong' },
              ' by moving hardcoded credentials into automated secrets management.',
            ],
          ],
        },
      ],
    },
  ],
  communitySummary: [
    {
      id: 'issessions',
      organization: 'ISSessions — InfoSec Club at Sheridan College',
      dateRange: { start: 'Apr 2024', end: 'Apr 2026' },
      role: 'Club Coordinator & Executive Producer — Volunteer',
      bullets: [
        [
          'Ran joint events for ',
          { text: 'a 1,300+ member security club', emphasis: 'strong' },
          ' and represented it at intercollegiate forums; designed and deployed ',
          { text: '22 fantasy-themed CTF challenges across 6 categories', emphasis: 'strong' },
          '.',
        ],
        [
          'Produced multi-platform broadcasts, cutting post-production from ',
          { text: '5 days to 3 hours', emphasis: 'strong' },
          ' per session.',
        ],
      ],
      crossLink: '#community',
    },
    {
      id: 'bearhacks',
      organization: 'BearHacks — Sheridan College Hackathon',
      dateRange: { start: 'Feb 2025', end: 'Apr 2026' },
      role: 'Co-Chair, Dev Lead & Core Organizer',
      bullets: [
        [
          { text: "Co-chaired Sheridan's first-ever hybrid hackathon", emphasis: 'strong' },
          ' in under 4 weeks, then led development in 2026 for ',
          { text: '200+ hackers', emphasis: 'strong' },
          ' with a FastAPI and Supabase backend that served ',
          { text: '28,400 requests', emphasis: 'strong' },
          ' over the event weekend.',
        ],
      ],
      crossLink: '#community',
    },
  ],
  projectSummary: [
    {
      id: 'burpcord',
      organization: 'Burpcord',
      href: 'https://portswigger.net/bappstore/b4df2fbd9a9f47468994436e58aa6234',
      dateRange: { start: 'Jun 2025', end: 'Present' },
      stack: 'Java 21 · Gradle · Burp Suite Montoya API',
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
      organization: 'Sheridan Datathon Check-In App',
      dateRange: { start: 'Oct 2026', end: 'Oct 2026' },
      stack: 'Next.js · TypeScript · Supabase',
      bullets: [
        [
          'Fixed all ',
          { text: '23 findings from a security audit', emphasis: 'strong' },
          ' in one merged pull request, including an open redirect, a spoofable rate limit, and role grants that skipped email verification; moved the app to a nonce-based Content Security Policy.',
        ],
      ],
      crossLink: '#projects',
    },
    {
      id: 'fantasy-ctf',
      organization: 'Fantasy CTF',
      href: 'https://ctf.chron0.tech',
      dateRange: { start: 'Dec 2025', end: 'May 2026' },
      stack: 'React · TypeScript · Docker · Traefik · PostgreSQL · Redis',
      bullets: [
        [
          'Designed ',
          { text: '22 CTF challenges across 6 categories', emphasis: 'strong' },
          ', including cryptography, reverse engineering, and LLM prompt injection; hardened the self-hosted competition with isolated Docker networks, API allowlists, rate limiting, and HMAC-verified webhooks.',
        ],
      ],
      crossLink: '#projects',
    },
    {
      id: 'bearhacks-platform',
      organization: 'BearHacks Platform',
      dateRange: { start: 'Jan 2026', end: 'Apr 2026' },
      stack: 'Python · FastAPI · Supabase · Next.js',
      bullets: [
        [
          'Architected the backend for a ',
          { text: '200+ participant hackathon', emphasis: 'strong' },
          ': authentication, QR claiming, admin tools, and Apple and Google Wallet passes. Served ',
          { text: '28,400 requests', emphasis: 'strong' },
          ' over the event weekend, including 200+ live food orders.',
        ],
      ],
      crossLink: '#projects',
    },
    {
      id: 'memoryanalysis-powershell',
      organization: 'MemoryAnalysis.PowerShell',
      href: 'https://github.com/jondmarien/MemoryAnalysis.Powershell',
      dateRange: { start: 'Dec 2025', end: 'Mar 2026' },
      stack: 'Rust · C# · PowerShell · Volatility 3',
      bullets: [
        [
          'Built a PowerShell module for ',
          { text: 'memory-dump forensics', emphasis: 'strong' },
          ', with a Rust bridge to Volatility 3.',
        ],
      ],
      crossLink: '#projects',
    },
    {
      id: 'open-source-contributions',
      organization: 'Open Source Contributions',
      dateRange: { start: 'Jul 2026', end: 'Present' },
      stack: 'Rust · Python · TypeScript',
      bullets: [
        [
          'Merged ',
          { text: '15 pull requests into 6 third-party projects', emphasis: 'strong' },
          ', including features and fixes for YASB (5,900+ GitHub stars) and TokenSave (800+), and Windows support for a Stream Deck plugin.',
        ],
      ],
      crossLink: '#projects',
    },
  ],
  competencies: [
    {
      id: 'languages',
      label: 'Languages',
      items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'Swift', 'Kotlin', 'SQL', 'Bash', 'PowerShell', 'Rust', 'Go'],
    },
    {
      id: 'frontend-mobile',
      label: 'Frontend & Mobile',
      items: ['React', 'React Native', 'Expo', 'Next.js', 'Tailwind CSS', 'WidgetKit', 'ActivityKit', 'Jetpack Glance'],
    },
    {
      id: 'backend-data',
      label: 'Backend & Data',
      items: ['Node.js', 'FastAPI', 'REST APIs', 'OpenAPI', 'PostgreSQL', 'Prisma', 'MongoDB', 'Supabase', 'Redis'],
    },
    {
      id: 'security',
      label: 'Security',
      items: [
        'Threat Modeling',
        'Penetration Testing',
        'Web & API Security',
        'Burp Suite',
        'Metasploit',
        'Wireshark',
        'Ghidra',
        'Volatility',
        'OWASP Top 10',
        'Code Review',
        'Secrets Management (Infisical)',
        'DevSecOps',
      ],
    },
    {
      id: 'testing-devops',
      label: 'Testing & DevOps',
      items: ['Jest', 'Pytest', 'GitHub Actions', 'CI/CD', 'Docker', 'Traefik', 'Vercel', 'Cloudflare', 'Sentry', 'Linux', 'Git'],
    },
  ],
  credentials: [
    {
      id: 'certifications',
      label: 'Certifications',
      items: ['Burp Suite Certified Practitioner (BSCP) — in progress, expected Feb 2027'],
    },
    {
      id: 'awards',
      label: 'Awards',
      items: ['Most Impactful Project, Canada DevOps Hackathon (Nov 2025) — Docker container health monitor'],
    },
  ],
  education: [
    {
      id: 'sheridan',
      school: 'Sheridan College — Institute of Technology, Oakville, Canada',
      dateRange: { start: '2021', end: 'Dec 2025' },
      degree: 'Honours Bachelor of Information Sciences (Cyber Security)',
      certificate: 'Undergraduate Certificate in Resilience, Ethics, & Adaptation',
    },
  ],
};
