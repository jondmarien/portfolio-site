import { profile } from './profile.js';
import { resume } from './resume.js';

const siteUrl = 'https://www.chron0.tech';

export const seo = {
  siteUrl,
  canonicalUrl: `${siteUrl}/`,
  siteName: 'chrono',
  locale: 'en_US',
  themeColor: '#0b0d10',
  title: 'Jon Marien | CTO @ D-Sports · AppSec · Pentest · CTF',
  description:
    'CTO & appsec engineer at D-Sports: I build the product, then pentest it. Burp Suite, 840 PRs, ISSessions CTF design, BearHacks dev lead, resume PDFs.',  keywords: [
    'Jon Marien',
    'chrono',
    'application security engineer',
    'penetration tester',
    'security engineer',
    'DevSecOps',
    'offensive security',
    'CTO',
    'D-Sports',
    'cybersecurity portfolio',
    'TypeScript',
    'ISSessions',
    'BearHacks',
    'Sheridan College',
    'Burp Suite',
    'BSCP',
    'CVE writeups',
    'CTF',
    'security research',
    'hire',
    'portfolio resume',
  ],
  author: profile.hero.name,
  og: {
    type: 'website',
    image: `${siteUrl}/og/jon-marien.jpg`,
    imageAlt: 'Jon Marien — CTO, application security engineer, and CTF organizer',
    imageWidth: 1200,
    imageHeight: 1200,
  },
  twitter: {
    card: 'summary_large_image',
  },
  resumePdf: {
    href: resume.pdfDownload.href,
    title: `${profile.hero.name} Resume (PDF)`,
  },
  resumePdfs: resume.tracks.map((track) => ({
    href: track.pdf.href,
    title: `${profile.hero.name} Resume — ${track.label} (PDF)`,
  })),
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: seoSiteLabel(),
        description:
          'Portfolio of Jon Marien — CTO and application security engineer with DevSecOps, offensive research, CTF work, and shipped full-stack projects.',
        inLanguage: 'en-US',
        publisher: { '@id': `${siteUrl}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: profile.hero.name,
        alternateName: 'chrono',
        url: siteUrl,
        image: `${siteUrl}/og/jon-marien.jpg`,
        jobTitle: 'Chief Technology Officer & Application Security Engineer',
        description: resume.tagline,
        email: 'mailto:jon@chron0.tech',
        worksFor: {
          '@type': 'Organization',
          name: 'D-Sports',
          url: 'https://d-sports.org',
        },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'Sheridan College',
        },
        // hasCredential asserts a credential the person holds, so only earned entries belong
        // here. In-progress certifications stay in the resume UI, never in structured data.
        ...buildEarnedCredentials(),
        knowsAbout: [
          'Application Security',
          'Penetration Testing',
          'Threat Modeling',
          'Cybersecurity',
          'DevSecOps',
          'Offensive Security',
          'TypeScript',
          'React Native',
          'Full-Stack Engineering',
          'Capture The Flag',
          'CVE Analysis',
          'Community Leadership',
        ],
        sameAs: profile.links.map((link) => link.href),
      },
      {
        '@type': 'ProfilePage',
        '@id': `${siteUrl}/#profile`,
        url: siteUrl,
        name: `${profile.hero.name} — Portfolio`,
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': `${siteUrl}/#person` },
        inLanguage: 'en-US',
        dateModified: resume.lastUpdated,
      },
    ],
  },
};

function seoSiteLabel() {
  return `${profile.hero.name} (${profile.brand.title})`;
}

// Returns a `hasCredential` fragment only when at least one certification is earned, so
// crawlers never read an in-progress certification as held.
export function buildEarnedCredentials(certifications = resume.certifications) {
  const earned = certifications.filter((certification) => certification.status === 'earned');

  if (!earned.length) {
    return {};
  }

  return {
    hasCredential: earned.map((certification) => ({
      '@type': 'EducationalOccupationalCredential',
      name: certification.name,
      credentialCategory: 'certification',
    })),
  };
}
