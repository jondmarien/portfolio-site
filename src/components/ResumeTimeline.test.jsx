import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { resume } from '../data/resume.js';
import { ResumeTimeline } from './ResumeTimeline.jsx';

describe('ResumeTimeline', () => {
  it('renders organization name and role title', () => {
    render(<ResumeTimeline entries={resume.experience} />);

    expect(screen.getByText('D-Sports')).toBeInTheDocument();
    expect(screen.getByText(/Lead Software Engineer, Full-Stack & Security \(CTO\)/)).toBeInTheDocument();
  });

  it('renders the per-role date range inside each role toggle', () => {
    render(<ResumeTimeline entries={resume.experience} />);

    expect(
      screen.getByRole('button', { name: /Lead Software Engineer, Full-Stack & Security \(CTO\).*Oct 2025 – Present/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Senior Project Manager.*Jul 2025 – Oct 2025/ }),
    ).toBeInTheDocument();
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
});
