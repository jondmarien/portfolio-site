import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { resume } from '../data/resume.js';
import { ResumeView } from './ResumeView.jsx';

describe('ResumeView', () => {
  it('renders major resume subsections and cross-links', () => {
    render(<ResumeView resume={resume} />);

    expect(screen.getByRole('heading', { level: 3, name: 'experience' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'leadership & community' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'security projects' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'software projects' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'certifications & awards' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'education' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /see community/i })[0]).toHaveAttribute('href', '#community');
    expect(screen.getAllByRole('link', { name: /see projects/i })[0]).toHaveAttribute('href', '#projects');
    expect(screen.getByText(/Last updated: Dec 22, 2026/)).toBeInTheDocument();
  });

  it('renders the December 2026 audit work and BSCP status', () => {
    render(<ResumeView resume={resume} />);

    expect(screen.getByText('Sheridan Datathon Check-In App')).toBeInTheDocument();
    expect(screen.getByText(/all 23 findings from a security audit/)).toBeInTheDocument();
    expect(screen.getByText('expected Feb 2027')).toBeInTheDocument();
  });

  it('labels the security-research cross-link for what it actually opens', () => {
    render(<ResumeView resume={resume} />);

    const securityLink = screen.getByRole('link', { name: /see security research/i });

    expect(securityLink).toHaveAttribute('href', '#security');
    expect(screen.getAllByRole('link', { name: /^see projects →$/ }).length).toBeGreaterThan(0);
  });
});
