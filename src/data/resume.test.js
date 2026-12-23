import { describe, expect, it } from 'vitest';

import { resume } from './resume.js';

describe('resume data', () => {
  it('includes required top-level sections', () => {
    expect(resume.experience.length).toBeGreaterThan(0);
    expect(resume.leadership.length).toBeGreaterThan(0);
    expect(resume.securityProjects.length).toBeGreaterThan(0);
    expect(resume.softwareProjects.length).toBeGreaterThan(0);
    expect(resume.education).toHaveLength(1);
    expect(resume.lastUpdated).toBe('2026-12-22');
  });

  it('keeps the canonical resume PDF path working and points it at the AppSec resume', () => {
    expect(resume.pdfDownload.href).toBe('/resume/Jon_Marien_Resume.pdf');

    const appsecTrack = resume.tracks.find((track) => track.id === 'appsec');
    expect(appsecTrack.pdf.href).toBe('/resume/Jon_Marien_Resume.pdf');
  });

  it('offers a downloadable PDF for every resume track', () => {
    expect(resume.tracks.map((track) => track.id)).toEqual(['appsec', 'software', 'pentest', 'leadership']);

    resume.tracks.forEach((track) => {
      expect(track.pdf.href).toMatch(/^\/resume\/Jon_Marien_Resume(_[A-Za-z_]+)?\.pdf$/);
      expect(track.highlights.length).toBeGreaterThan(0);
      expect(track.skills.length).toBeGreaterThan(0);
    });

    const hrefs = resume.tracks.map((track) => track.pdf.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
  });

  it('mirrors the D-Sports progression from the December 2026 resumes', () => {
    const dSports = resume.experience.find((entry) => entry.id === 'd-sports');

    expect(dSports.dateRange).toEqual({ start: 'May 2025', end: 'Present' });
    expect(dSports.roles.map((role) => role.title)).toEqual([
      'Lead Software Engineer, Full-Stack & Security (CTO)',
      'Senior Project Manager',
      'Full Stack Security Software Engineer',
    ]);

    const ctoRole = dSports.roles[0];
    const ctoText = JSON.stringify(ctoRole.bullets);
    expect(ctoText).toContain('66% of the backend and 77% of the React Native app');
    expect(ctoText).toContain('840 merged pull requests');
    expect(ctoText).toContain('24 custom Expo native modules');
    expect(ctoText).toContain('18,000+ automated tests');
  });

  it('marks BSCP as in progress with the Feb 2027 target', () => {
    const bscp = resume.certifications.find((certification) => certification.id === 'bscp');

    expect(bscp.status).toBe('in-progress');
    expect(bscp.statusLabel).toBe('in progress');
    expect(bscp.meta).toBe('expected Feb 2027');
  });

  it('keeps the education entry accurate', () => {
    const sheridan = resume.education[0];

    expect(sheridan.degree).toBe('Honours Bachelor of Information Sciences (Cyber Security)');
    expect(sheridan.dateRange.end).toBe('Dec 2025');
  });

  it('never publishes the phone number from the PDFs', () => {
    expect(JSON.stringify(resume)).not.toMatch(/647|522-8033|522\.8033/);
  });

  it('keeps community and project summaries cross-linked to the page sections', () => {
    expect(resume.leadership.every((entry) => entry.crossLink === '#community')).toBe(true);
    expect(
      [...resume.securityProjects, ...resume.softwareProjects]
        .filter((entry) => entry.crossLink)
        .every((entry) => entry.crossLink === '#projects' || entry.crossLink === '#security'),
    ).toBe(true);
  });
});
