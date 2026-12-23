const dSportsLogo = new URL('../../assets/raw/logos/dsports.svg', import.meta.url).href;
const portraitPhoto = new URL('../../assets/raw/me/me.jpg', import.meta.url).href;
const issFantasyCtfTeamPictureOne = new URL(
  '../../assets/raw/images/iss-fantasy-ctf-team-picture-1.jpg',
  import.meta.url
).href;

export const profile = {
  brand: {
    title: '~/chrono',
    path: 'Jon Marien',
  },
  breadcrumb: ['~', 'jon-marien', 'index'],
  navigation: [
    { id: 'about', label: 'about', icon: '~' },
    { id: 'security', label: 'security', icon: '⚑' },
    { id: 'projects', label: 'projects', icon: '⌥' },
    { id: 'community', label: 'community', icon: '◈' },
    { id: 'resume', label: 'resume', icon: '▤' },
  ],
  links: [
    { id: 'github', label: 'github', href: 'https://github.com/jondmarien', icon: 'github' },
    {
      id: 'site',
      label: 'chron0.link',
      href: 'https://chron0.link',
      icon: 'link',
    },
    { id: 'blog', label: 'blog', href: 'https://quartz.chron0.tech', icon: 'blog' },
    {
      id: 'd-sports',
      label: 'd-sports',
      href: 'https://d-sports.org',
      icon: 'site',
      logoSrc: dSportsLogo,
      logoTone: 'accent',
      logoZoom: true,
    },
    { id: 'linkedin', label: 'linkedin', href: 'https://linkedin.com/in/jondmarien', icon: 'linkedin' },
    { id: 'twitch', label: 'twitch', href: 'https://twitch.tv/sirchronoblaze', icon: 'twitch' },
  ],
  hero: {
    prompt: 'whoami',
    name: 'Jon Marien',
    alias: '// chrono',
    tagline: ['CTO @ D-Sports', 'Full-Stack Engineer', 'Application Security'],
    badges: ['builder + breaker', 'full-stack TypeScript', 'application security'],
    media: [
      {
        id: 'personality-photo',
        src: portraitPhoto,
        alt: 'Portrait of Jon Marien',
        caption: 'Professional portrait',
      },
      {
        id: 'activities-photo',
        src: issFantasyCtfTeamPictureOne,
        alt: 'ISSessions Fantasy CTF team photo one',
        caption: 'Cybersecurity community activity',
      },
    ],
    paragraphs: [
      [
        'The fastest way to understand something is to try to break it, so I do both. I lead engineering and security as CTO at ',
        {
          text: 'D-Sports',
          href: 'https://d-sports.org',
        },
        ', a hockey fan engagement platform with digital collectibles, leaderboards, and wallets. I wrote ',
        { text: '66% of the backend and 77% of the React Native app', emphasis: 'strong' },
        ' across ',
        { text: '840 merged pull requests', emphasis: 'underline' },
        '.',
      ],
      [
        'Then I threat model the next feature, run ',
        { text: 'Burp Suite', emphasis: 'strong' },
        ' against auth, sessions, and the REST APIs, and fix what I find in the same codebase. Being on both sides of that is why I can explain why a finding matters, not just that it exists. I also built and published ',
        {
          text: 'Burpcord',
          href: 'https://portswigger.net/bappstore/b4df2fbd9a9f47468994436e58aa6234',
        },
        ' to the PortSwigger BApp Store, designed ',
        { text: '22 CTF challenges', emphasis: 'strong' },
        ' for ISSessions, and co-chaired ',
        { text: 'BearHacks', emphasis: 'strong' },
        '. The alias has been ',
        {
          text: 'chrono',
          variant: 'tag',
        },
        ' for years. ',
        { text: 'It fits.', emphasis: 'accent' },
      ],
    ],
  },
  contact: [
    { id: 'work-email', label: 'work email', text: 'jon@d-sports.org', href: 'mailto:jon@d-sports.org', icon: 'email' },
    { id: 'personal-email', label: 'personal email', text: 'jon@chron0.tech', href: 'mailto:jon@chron0.tech', icon: 'email' },
    { id: 'github', label: 'github', text: 'jondmarien', href: 'https://github.com/jondmarien', icon: 'github' },
    { id: 'linkedin', label: 'linkedin', text: 'jondmarien', href: 'https://linkedin.com/in/jondmarien', icon: 'linkedin' },
    { id: 'site', label: 'site', text: 'chron0.link', href: 'https://chron0.link', icon: 'site' },
    { id: 'blog', label: 'blog', text: 'quartz.chron0.tech', href: 'https://quartz.chron0.tech', icon: 'blog' },
    { id: 'twitch', label: 'twitch', text: 'sirchronoblaze', href: 'https://twitch.tv/sirchronoblaze', icon: 'twitch' },
  ],
  repo: {
    href: 'https://github.com/jondmarien/portfolio-site',
    label: 'this repo on github',
  },
};
