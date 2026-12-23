import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import App from './App.jsx';
import { profile } from './data/profile.js';

describe('App', () => {
  it('renders the primary navigation anchors and portfolio sections', () => {
    render(<App />);

    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' });
    const navigationLinks = within(navigation).getAllByRole('link').map((link) => link.textContent);

    profile.navigation.forEach((item) => {
      expect(within(navigation).getByRole('link', { name: new RegExp(item.label, 'i') })).toHaveAttribute('href', `#${item.id}`);
    });
    expect(navigationLinks).toEqual(['~about', '⚑security', '⌥projects', '◈community', '▤resume']);

    const sectionHeadings = screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent);
    expect(sectionHeadings).toEqual(['# contributions', 'security research', 'projects', 'community', 'resume']);

    expect(screen.getByRole('heading', { level: 2, name: 'community' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 2, name: 'contact' })).not.toBeInTheDocument();
    const profileBadges = within(screen.getByLabelText('Profile badges')).getAllByText(
      /builder \+ breaker|full-stack typescript|application security/i,
    );
    expect(profileBadges).toHaveLength(3);
    expect(screen.getByLabelText('Profile badges')).not.toHaveTextContent(/\brun\b/i);
    expect(screen.getByLabelText('Profile badges')).toHaveTextContent('./builder + breaker');
    expect(screen.getByText('It fits.')).toHaveClass('rich-text-accent');
    expect(screen.getByText('chrono')).toHaveClass('inline-tag');
  });

  it('sorts projects from controls in the projects section header', () => {
    const { container } = render(<App />);

    fireEvent.click(screen.getByRole('radio', { name: 'A-Z' }));

    expect(screen.getByRole('radiogroup', { name: 'Sort projects' })).toBeInTheDocument();
    expect(projectNames(container).slice(0, 3)).toEqual(['Automotive Security Capstone', 'BearHacks Web Portals', 'Burpcord']);
  });

  it('keeps full contact paths visible in the sidebar', () => {
    render(<App />);

    const sidebarContact = screen.getByLabelText('Contact');

    expect(within(sidebarContact).getByRole('link', { name: /jon@d-sports.org/i })).toHaveAttribute(
      'href',
      'mailto:jon@d-sports.org',
    );
    expect(within(sidebarContact).getByText('linkedin').closest('.contact-row')?.querySelector('a')).toHaveAttribute(
      'href',
      'https://linkedin.com/in/jondmarien',
    );
    expect(within(sidebarContact).getByText('personal email')).toBeInTheDocument();
    expect(within(sidebarContact).getByText('blog')).toBeInTheDocument();
  });

  it('scrolls the sidebar scroll region when wheel input starts on the sidebar', () => {
    render(<App />);

    const sidebar = screen.getByLabelText('Portfolio sidebar');
    const scrollRegion = sidebar.querySelector('.sidebar-desktop-content');
    Object.defineProperty(scrollRegion, 'scrollHeight', { configurable: true, value: 1200 });
    Object.defineProperty(scrollRegion, 'clientHeight', { configurable: true, value: 300 });
    scrollRegion.scrollTop = 0;

    fireEvent.wheel(sidebar, { deltaY: 180 });

    expect(scrollRegion.scrollTop).toBe(180);
  });

  it('marks the active sidebar section and updates it when a nav link is clicked', () => {
    render(<App />);

    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' });
    const aboutLink = within(navigation).getByRole('link', { name: /about/i });
    const securityLink = within(navigation).getByRole('link', { name: /security/i });

    expect(aboutLink).toHaveAttribute('aria-current', 'location');

    fireEvent.click(securityLink);

    expect(securityLink).toHaveAttribute('aria-current', 'location');
    expect(aboutLink).not.toHaveAttribute('aria-current');
  });

  it('renders BearHacks backend work in community and projects sections', () => {
    render(<App />);

    expect(screen.getByText('BearHacks Backend')).toBeInTheDocument();
    expect(screen.getByText(/Render-hosted API for BearHacks 2026/)).toBeInTheDocument();
    expect(screen.getByText(/co-chaired Sheridan's first-ever hybrid hackathon/i)).toBeInTheDocument();
    expect(screen.getByAltText('Portrait of Jon Marien')).toBeInTheDocument();
    expect(screen.getByAltText('ISSessions Fantasy CTF team photo one')).toBeInTheDocument();
  });

  it('renders the resume section with the resume track switcher and download link', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'resume' })).toBeInTheDocument();
    expect(screen.getByRole('radiogroup', { name: 'Choose resume track' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /download pdf/i })).toHaveAttribute('href', '/resume/Jon_Marien_Resume.pdf');
    expect(screen.getByText(/Lead Software Engineer, Full-Stack & Security/)).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /see projects/i }).length).toBeGreaterThan(0);
  });

  it('links to this repository from the site footer', () => {
    render(<App />);

    const footer = screen.getByRole('contentinfo', { name: /site footer/i });
    const repoLink = within(footer).getByRole('link', { name: /this repo on github/i });

    expect(repoLink).toHaveAttribute('href', 'https://github.com/jondmarien/portfolio-site');
    expect(repoLink).toHaveAttribute('target', '_blank');
    expect(repoLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('shows directional cursor classes while wheel scrolling', () => {
    vi.useFakeTimers();
    render(<App />);

    const root = document.documentElement;
    fireEvent.wheel(window, { deltaY: 120 });
    expect(root).toHaveClass('is-scrolling-down');

    fireEvent.wheel(window, { deltaY: -120 });
    expect(root).toHaveClass('is-scrolling-up');
    expect(root).not.toHaveClass('is-scrolling-down');

    vi.advanceTimersByTime(200);
    expect(root).not.toHaveClass('is-scrolling-up');
    expect(root).not.toHaveClass('is-scrolling-down');
    vi.useRealTimers();
  });

  it('opens the custom context menu when right-clicking page margins outside the layout', () => {
    render(<App />);

    fireEvent.contextMenu(document.body, { clientX: 24, clientY: 180 });

    expect(screen.getByRole('menu', { name: 'Site context menu' })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Copy' })).toBeInTheDocument();
  });

  it('opens profile and ISSessions images in a larger modal preview', () => {
    render(<App />);

    fireEvent.click(screen.getByAltText('Portrait of Jon Marien'));
    expect(screen.getByRole('dialog', { name: 'Portrait of Jon Marien' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /close image preview/i }));
    expect(screen.queryByRole('dialog', { name: 'Portrait of Jon Marien' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByAltText('ISSessions Fantasy CTF closing ceremony'));
    expect(screen.getByRole('dialog', { name: 'ISSessions Fantasy CTF closing ceremony' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /next modal image/i }));
    expect(screen.getByRole('dialog', { name: 'ISSessions Fantasy CTF team photo two' })).toBeInTheDocument();
  });
});

function projectNames(container) {
  return [...container.querySelectorAll('.project-name')].map((element) => element.textContent);
}
