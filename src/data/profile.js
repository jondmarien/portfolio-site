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
    tagline: ['CTO @ D-Sports', 'Application Security', 'Penetration Testing'],
    badges: ['builder + breaker', 'appsec', 'full-stack TypeScript'],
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
        'I build products and then try to break them. CTO at ',
        {
          text: 'D-Sports',
          href: 'https://d-sports.org',
        },
        ', where I wrote most of the backend and the React Native app — ',
        { text: '66% of backend and 77% of mobile commits across 840 merged pull requests', emphasis: 'strong' },
        ' — then threat model and pentest what we shipped with Burp Suite.',
      ],
      [
        'Being on both sides is the point: it means I can explain ',
        { text: 'why a finding matters', emphasis: 'italic' },
        ', not just that it exists. Burpcord, my Burp Suite extension, is on the ',
        { text: 'PortSwigger BApp Store', emphasis: 'strong' },
        '. For the 2026 ISSessions Fantasy CTF I designed ',
        { text: '22 challenges across 6 categories', emphasis: 'strong' },
        ', including a full LLM security track, and fixed all 23 audit findings on the Sheridan Datathon check-in app in one PR. I ',
        { text: 'co-chair and lead development for BearHacks', emphasis: 'strong' },
        ' and coordinated ',
        { text: 'ISSessions', emphasis: 'strong' },
        ' for a 1,300+ member security club. The alias has been ',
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
};
