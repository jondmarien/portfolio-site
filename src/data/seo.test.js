import { describe, expect, it } from 'vitest';

import { buildEarnedCredentials, seo } from './seo.js';

describe('seo', () => {
  it('keeps title and description within common SERP / social limits', () => {
    expect(seo.title.length).toBeLessThanOrEqual(70);
    expect(seo.description.length).toBeGreaterThan(80);
    expect(seo.description.length).toBeLessThanOrEqual(160);
  });

  it('uses resume-backed credentials in structured data', () => {
    const person = seo.jsonLd['@graph'].find((node) => node['@type'] === 'Person');

    expect(person.name).toBe('Jon Marien');
    expect(person.jobTitle).toMatch(/Chief Technology Officer/i);
    expect(person.worksFor.name).toBe('D-Sports');
    expect(person.description).toBeTruthy();
    expect(person.sameAs.length).toBeGreaterThan(3);
  });

  it('never claims an in-progress certification as held', () => {
    const person = seo.jsonLd['@graph'].find((node) => node['@type'] === 'Person');

    expect(person).not.toHaveProperty('hasCredential');
    expect(JSON.stringify(seo.jsonLd)).not.toMatch(/Burp Suite Certified Practitioner/);
  });

  it('only emits hasCredential for earned certifications', () => {
    const inProgressOnly = buildEarnedCredentials([
      { id: 'bscp', name: 'BSCP', status: 'in-progress', statusLabel: 'in progress', meta: 'expected Feb 2027' },
    ]);
    expect(inProgressOnly).toEqual({});

    const withEarned = buildEarnedCredentials([
      { id: 'bscp', name: 'BSCP', status: 'in-progress', statusLabel: 'in progress', meta: 'expected Feb 2027' },
      { id: 'sec-plus', name: 'CompTIA Security+', status: 'earned' },
    ]);
    expect(withEarned.hasCredential).toEqual([
      { '@type': 'EducationalOccupationalCredential', name: 'CompTIA Security+', credentialCategory: 'certification' },
    ]);
  });

  it('speaks to recruiter and security-community audiences', () => {
    const combined = `${seo.title} ${seo.description}`.toLowerCase();

    expect(combined).toMatch(/cto|resume/);
    expect(combined).toMatch(/appsec|pentest|burp|cve|ctf/);
    expect(combined).toMatch(/issessions|bearhacks/);
  });

  it('points social previews at a public OG image and resume PDF', () => {
    expect(seo.og.image).toMatch(/^https:\/\/www\.chron0\.tech\/og\//);
    expect(seo.resumePdf.href).toBe('/resume/Jon_Marien_Resume.pdf');
    expect(seo.resumePdfs).toHaveLength(4);
  });
});
