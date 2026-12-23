import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { resume } from '../data/resume.js';
import { ResumeTimeline } from './ResumeTimeline.jsx';

describe('ResumeTimeline', () => {
  it('renders organization name and the current role title', () => {
    render(<ResumeTimeline entries={resume.experience} />);

    expect(screen.getByText(/D-Sports \| Transforming the Digital Sports Fan Landscape/)).toBeInTheDocument();
    expect(screen.getByText('Lead Software Engineer, Full-Stack & Security (CTO)')).toBeInTheDocument();
  });

  it('renders the organization date range and per-role dates', () => {
    render(<ResumeTimeline entries={resume.experience} />);

    expect(screen.getByText('May 2025 – Present')).toBeInTheDocument();
    expect(screen.getByText('Oct 2025 – Present')).toBeInTheDocument();
  });

  it('renders first bullet text for expanded role', () => {
    render(<ResumeTimeline entries={resume.experience} />);

    expect(screen.getByText(/Set technical direction and lead engineering/)).toBeInTheDocument();
  });

  it('expands collapsed role when toggle is clicked', () => {
    render(<ResumeTimeline entries={resume.experience} />);

    const collapsedToggle = screen.getByRole('button', { name: /Senior Project Manager/i });
    expect(collapsedToggle).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(collapsedToggle);

    expect(collapsedToggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(/Turned company goals into project plans/)).toBeInTheDocument();
  });

  it('shows the founding engineer role in the D-Sports progression', () => {
    render(<ResumeTimeline entries={resume.experience} />);

    expect(screen.getByRole('button', { name: /Full Stack Security Software Engineer/i })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });

  it('does not repeat the org date range on a role without its own dates', () => {
    render(<ResumeTimeline entries={resume.experience} />);

    // Hackalyst's only role has no role-level dateRange, so "Jun 2025 – Apr 2026" must
    // appear once in the header and not again on the role toggle.
    const hackalystToggle = screen.getByRole('button', { name: /Lead Security Engineer \(Pro Bono\)/i });
    expect(hackalystToggle).not.toHaveTextContent('Jun 2025 – Apr 2026');
    expect(hackalystToggle).toHaveTextContent('Mississauga, ON');
    expect(screen.getAllByText('Jun 2025 – Apr 2026')).toHaveLength(1);
  });

  it('shows role-level dates when they narrow the org range', () => {
    render(<ResumeTimeline entries={resume.experience} />);

    const ctoToggle = screen.getByRole('button', {
      name: /Lead Software Engineer, Full-Stack & Security \(CTO\)/i,
    });

    expect(ctoToggle).toHaveTextContent('Oct 2025 – Present');
    expect(ctoToggle).toHaveTextContent('Remote');
    expect(screen.getByText('May 2025 – Present')).toBeInTheDocument();
  });
});
