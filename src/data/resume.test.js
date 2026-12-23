import { describe, expect, it } from 'vitest';

import { resume } from './resume.js';

describe('resume data', () => {
  it('includes required top-level sections', () => {
    expect(resume.experience.length).toBeGreaterThan(0);
    expect(resume.competencies.some((c) => c.id === 'languages')).toBe(true);
    expect(resume.education).toHaveLength(1);
    expect(resume.lastUpdated).toBe('2026-12-22');
    expect(resume.pdfDownload.href).toBe('/resume/Jon_Marien_Resume.pdf');
  });

  it('offers a resume track per December 2026 PDF', () => {
    expect(resume.tracks.map((track) => track.id)).toEqual(['appsec', 'software', 'pentest', 'leadership']);
    expect(resume.defaultTrackId).toBe('appsec');

    const pdfHrefs = resume.tracks.map((track) => track.pdf.href);
    expect(new Set(pdfHrefs).size).toBe(resume.tracks.length);
    expect(pdfHrefs).toContain(resume.pdfDownload.href);

    pdfHrefs.forEach((href) => {
      expect(href).toMatch(/^\/resume\/Jon_Marien_Resume[A-Za-z_]*\.pdf$/);
    });
  });

  it('keeps the D-Sports progression accurate', () => {
    const dSports = resume.experience.find((e) => e.id === 'd-sports');

    expect(dSports.dateRange).toEqual({ start: 'May 2025', end: 'Present' });
    expect(dSports.roles.map((role) => role.id)).toEqual([
      'd-sports-lead-swe-security',
      'd-sports-senior-pm',
      'd-sports-founding-engineer',
    ]);
    expect(dSports.roles[0].title).toMatch(/CTO/i);
    expect(dSports.roles[0].dateRange).toEqual({ start: 'Oct 2025', end: 'Present' });
    expect(dSports.roles[1].dateRange).toEqual({ start: 'Jul 2025', end: 'Oct 2025' });
    expect(dSports.roles[2].dateRange).toEqual({ start: 'May 2025', end: 'Oct 2025' });
    expect(dSports.roles[0].bullets.length).toBeGreaterThan(0);
  });

  it('keeps verified metrics in the resume copy', () => {
    const text = JSON.stringify(resume);

    expect(text).toContain('66% of the backend and 77% of the React Native app');
    expect(text).toContain('840 merged pull requests');
    expect(text).toContain('24 custom Expo native modules');
    expect(text).toContain('18,000+ automated tests');
    expect(text).toContain('23 findings from a security audit');
    expect(text).toContain('28,400 requests');
    expect(text).toContain('1,300+ member security club');
  });

  it('keeps BSCP marked as in progress with the February 2027 target', () => {
    const certifications = resume.credentials.find((group) => group.id === 'certifications');
    const text = certifications.items.join(' ');

    expect(text).toContain('in progress');
    expect(text).toContain('expected Feb 2027');
    expect(text).not.toMatch(/completed|passed|earned/i);
  });

  it('records the December 2025 graduation date', () => {
    expect(resume.education[0].dateRange).toEqual({ start: '2021', end: 'Dec 2025' });
    expect(resume.education[0].degree).toBe('Honours Bachelor of Information Sciences (Cyber Security)');
  });

  it('includes trimmed community and project summaries with cross-links', () => {
    expect(resume.communitySummary.every((entry) => entry.crossLink === '#community')).toBe(true);
    expect(resume.projectSummary.every((entry) => entry.crossLink === '#projects')).toBe(true);
  });

  it('never publishes a phone number', () => {
    expect(JSON.stringify(resume)).not.toMatch(/647|522-8033|522\.8033/);
  });
});
