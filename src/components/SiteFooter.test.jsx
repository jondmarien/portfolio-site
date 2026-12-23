import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { profile } from '../data/profile.js';
import { SiteFooter } from './SiteFooter.jsx';

describe('SiteFooter', () => {
  it('links to this repository with safe external link attributes', () => {
    render(<SiteFooter profile={profile} />);

    const repoLink = screen.getByRole('link', { name: /this repo on github/i });

    expect(repoLink).toHaveAttribute('href', 'https://github.com/jondmarien/portfolio-site');
    expect(repoLink).toHaveAttribute('target', '_blank');
    expect(repoLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('keeps links and contact paths reachable from the footer', () => {
    render(<SiteFooter profile={profile} />);

    const links = screen.getByLabelText('Footer links');
    const contact = screen.getByLabelText('Footer contact');

    expect(within(links).getByRole('link', { name: /github/i })).toHaveAttribute('href', 'https://github.com/jondmarien');
    expect(within(contact).getByRole('link', { name: /jon@chron0\.tech/i })).toHaveAttribute('href', 'mailto:jon@chron0.tech');
  });

  it('does not publish a phone number', () => {
    const { container } = render(<SiteFooter profile={profile} />);

    expect(container.textContent).not.toMatch(/647|522-8033|522\.8033/);
  });
});
