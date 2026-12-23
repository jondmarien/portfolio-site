import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { resume } from '../data/resume.js';
import { ResumeView } from './ResumeView.jsx';

describe('ResumeView', () => {
  it('renders major resume subsections and cross-links', () => {
    render(<ResumeView resume={resume} />);

    expect(screen.getByRole('heading', { level: 3, name: 'experience' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'leadership & community' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'selected projects' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'technical skills' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'certifications & awards' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'education' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /see community/i })[0]).toHaveAttribute('href', '#community');
    expect(screen.getAllByRole('link', { name: /see projects/i })[0]).toHaveAttribute('href', '#projects');
    expect(screen.getByText(/Last updated: Dec 22, 2026/)).toBeInTheDocument();
  });

  it('renders certifications and awards as their own rows', () => {
    render(<ResumeView resume={resume} />);

    expect(screen.getByText('Certifications')).toBeInTheDocument();
    expect(screen.getByText(/Burp Suite Certified Practitioner \(BSCP\) — in progress, expected Feb 2027/)).toBeInTheDocument();
    expect(screen.getByText('Awards')).toBeInTheDocument();
    expect(screen.getByText(/Most Impactful Project, Canada DevOps Hackathon/)).toBeInTheDocument();
  });
});
