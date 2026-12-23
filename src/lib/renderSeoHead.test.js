import { describe, expect, it } from 'vitest';

import { renderSeoHead } from './renderSeoHead.js';
import { seo } from '../data/seo.js';

describe('renderSeoHead', () => {
  it('renders core meta, og, twitter, and json-ld tags', () => {
    const head = renderSeoHead();

    expect(head).toContain('<title>Jon Marien | CTO @ D-Sports · Full-Stack');
    expect(head).toContain('property="og:title"');
    expect(head).toContain('name="twitter:card"');
    expect(head).toContain('type="application/ld+json"');
    expect(head).toContain('"@type":"Person"');
    expect(head).toContain('rel="canonical"');
    expect(head).toContain('type="application/pdf"');
  });

  it('advertises every resume PDF as an alternate, without duplicating the canonical one', () => {
    const head = renderSeoHead();
    const pdfLinks = [...head.matchAll(/<link rel="alternate" type="application\/pdf" href="([^"]+)"/g)].map(
      (match) => match[1],
    );

    expect(pdfLinks).toHaveLength(seo.resumePdfs.length);
    expect(new Set(pdfLinks).size).toBe(pdfLinks.length);
    expect(pdfLinks).toContain(seo.resumePdf.href);
    expect(pdfLinks).toContain('/resume/Jon_Marien_Resume_Penetration_Testing.pdf');
  });
});
