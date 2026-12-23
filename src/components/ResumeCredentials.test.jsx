import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { resume } from '../data/resume.js';
import { ResumeCredentials } from './ResumeCredentials.jsx';

describe('ResumeCredentials', () => {
  it('keeps BSCP clearly in progress with its target date', () => {
    render(<ResumeCredentials awards={resume.awards} certifications={resume.certifications} />);

    expect(screen.getByText('Burp Suite Certified Practitioner (BSCP)')).toBeInTheDocument();
    expect(screen.getByText('in progress')).toHaveClass('is-in-progress');
    expect(screen.getByText('expected Feb 2027')).toBeInTheDocument();
  });

  it('renders the hackathon award', () => {
    render(<ResumeCredentials awards={resume.awards} certifications={resume.certifications} />);

    expect(screen.getByText('Most Impactful Project, Canada DevOps Hackathon')).toBeInTheDocument();
    expect(screen.getByText(/Nov 2025 · Docker container health monitor/)).toBeInTheDocument();
  });
});
