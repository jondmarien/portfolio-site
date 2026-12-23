import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ProjectList } from './ProjectList.jsx';
import { projects } from '../data/projects.js';

describe('ProjectList', () => {
  it('renders cool-tech featured projects first and expands the archive on demand', () => {
    const extraProjectCount = projects.filter((project) => !project.featured).length;

    render(<ProjectList projects={projects} />);

    expect(screen.getByRole('region', { name: 'Flagship projects' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Project archive' })).toBeInTheDocument();

    const featuredNames = projects.filter((project) => project.featured).map((project) => project.name);
    expect(featuredNames).toEqual([
      'FantasyCTF',
      'D-Sports',
      'Datathon Check-In App',
      'Nexus C2',
      'Automotive Security Capstone',
      'Burpcord',
      'MemoryAnalysis.Powershell',
      'BearHacks Web Portals',
    ]);
    expect(screen.queryByText('LinkCoder')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: `+ show more (${extraProjectCount} projects)` }));

    const archiveNames = projects.filter((project) => !project.featured).map((project) => project.name);
    expect(archiveNames.slice(0, 4)).toEqual([
      'LinkCoder',
      'AI-UGC Pipeline',
      'Rich Presence for Discord',
      'Lac Edja Fish Map',
    ]);
    expect(screen.getByText('LinkCoder')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'linkcoder ↗' })).toHaveAttribute('href', 'https://link.chron0.tech');
    expect(screen.getByRole('link', { name: 'qrcoder ↗' })).toHaveAttribute('href', 'https://qrcoder.chron0.tech');
    expect(screen.getByRole('link', { name: 'mediacoder ↗' })).toHaveAttribute('href', 'https://mediacoder.chron0.tech');
    expect(screen.getByRole('button', { name: '↑ show less' })).toHaveAttribute('aria-expanded', 'true');
  });

  it('omits the toggle when every project is featured', () => {
    const featuredOnlyProjects = projects.filter((project) => project.featured);

    render(<ProjectList projects={featuredOnlyProjects} />);

    expect(screen.queryByRole('button', { name: /^\+ show more/i })).not.toBeInTheDocument();
  });

  it('flips a project card to show details without hiding its links', () => {
    render(<ProjectList projects={[projects.find((project) => project.id === 'bearhacks-web-portals')]} />);

    const detailsButton = screen.getByRole('button', { name: /^Show details about BearHacks Web Portals/i });

    expect(screen.getByText(/Registration and admin portals/)).toBeInTheDocument();
    expect(screen.queryByText('Builder / maintainer')).not.toBeInTheDocument();
    expect(detailsButton).toHaveTextContent('view details');
    expect(screen.getByRole('link', { name: 'user portal ↗' })).toHaveAttribute('href', 'https://me.bearhacks.com');

    fireEvent.click(detailsButton);

    expect(detailsButton).toHaveAttribute('aria-pressed', 'true');
    expect(detailsButton).toHaveTextContent('back to summary');
    expect(screen.queryByText(/Registration and admin portals/)).not.toBeInTheDocument();
    expect(screen.getByText('Dev Lead / Core Organizer')).toBeInTheDocument();
    expect(screen.getByText('119 visitors')).toBeInTheDocument();
    expect(screen.getByText('29K')).toBeInTheDocument();
    const adminLink = screen.getByRole('link', { name: 'admin portal ↗' });
    expect(adminLink).toHaveAttribute('href', 'https://admin.bearhacks.com');

    fireEvent.click(adminLink);

    expect(detailsButton).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Dev Lead / Core Organizer')).toBeInTheDocument();
  });

  it('places project links above the details action for consistent scanning', () => {
    const { container } = render(<ProjectList projects={[projects.find((project) => project.id === 'd-sports')]} />);

    const actions = container.querySelector('.project-actions');

    expect(actions?.children[0]).toHaveClass('project-links');
    expect(actions?.children[1]).toHaveClass('project-info-toggle');
  });

  it('shows repo-backed details for newly enriched project cards', () => {
    const hemostat = projects.find((project) => project.id === 'hemostat');

    render(<ProjectList projects={[{ ...hemostat, featured: true }]} />);

    const detailsButton = screen.getByRole('button', { name: /^Show details about HemoStat/i });

    expect(screen.getByText(/Autonomous Docker container health monitoring system/)).toBeInTheDocument();

    fireEvent.click(detailsButton);

    expect(screen.getByText('Most Impactful Project winner')).toBeInTheDocument();
    expect(screen.getByText('Redis pub/sub + shared state')).toBeInTheDocument();
  });

  it('surfaces flagship FantasyCTF context and links on the default card', () => {
    const fantasyCtf = projects.find((project) => project.id === 'fantasy-ctf');

    render(<ProjectList projects={[fantasyCtf]} />);

    expect(screen.getByText(/22-challenge high-fantasy CTF/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'ctf.chron0.tech ↗' })).toHaveAttribute('href', 'https://ctf.chron0.tech');
    expect(screen.getByRole('link', { name: 'challenges repo ↗' })).toHaveAttribute(
      'href',
      'https://github.com/jondmarien/fantasy_ctf_challs'
    );
    expect(screen.getByRole('link', { name: 'site repo ↗' })).toHaveAttribute(
      'href',
      'https://github.com/jondmarien/ctfd-live-scoreboard'
    );

    fireEvent.click(screen.getByRole('button', { name: /^Show details about FantasyCTF/i }));

    expect(screen.getByText('Challenge designer / site builder / infra operator')).toBeInTheDocument();
    expect(screen.getByText('300+ attendee')).toBeInTheDocument();
    expect(screen.getByText('22 across crypto, prog, OSINT, rev, LLM, misc')).toBeInTheDocument();
    expect(screen.getByText('Beginner → Mythic (100 → 2000 GP)')).toBeInTheDocument();
    expect(screen.getByText('CTFd + custom theme + React 19 SPA')).toBeInTheDocument();
    expect(screen.getByText('Hetzner CPX21 + Traefik + LiteLLM (~$10/mo)')).toBeInTheDocument();
    expect(screen.getByText('BYO-key — zero shared quota, zero abuse vector')).toBeInTheDocument();
  });

  it('surfaces event scale and reliability context for the CTFd scoreboard', () => {
    const scoreboard = projects.find((project) => project.id === 'ctfd-live-scoreboard');

    render(<ProjectList projects={[scoreboard]} />);

    fireEvent.click(screen.getByRole('button', { name: /^\+ show more/i }));
    fireEvent.click(screen.getByRole('button', { name: /^Show details about CTFd Live Scoreboard/i }));

    expect(screen.getByText('300+ hybrid attendees')).toBeInTheDocument();
    expect(screen.getByText('3 days live')).toBeInTheDocument();
    expect(screen.getByText('2 event patches')).toBeInTheDocument();
  });

  it('shows project start and end or update dates on project cards', () => {
    render(
      <ProjectList
        projects={[
          projects.find((project) => project.id === 'd-sports'),
          projects.find((project) => project.id === 'automotive-security-capstone'),
        ]}
      />
    );

    expect(screen.getByText('May 2025 - updated Dec 2026')).toBeInTheDocument();
    expect(screen.getByText('Jan 2025 - Apr 2025')).toBeInTheDocument();
  });

  it('shows featured project media up front and archive media only after details open', () => {
    const featuredProject = {
      ...projects.find((project) => project.id === 'd-sports'),
      media: {
        type: 'image',
        src: '/assets/projects/d-sports-placeholder.png',
        alt: 'D-Sports app preview placeholder',
      },
    };
    const archiveProject = {
      ...projects.find((project) => project.id === 'link-shortener'),
      featured: false,
      media: {
        type: 'image',
        src: '/assets/projects/linkcoder-placeholder.png',
        alt: 'LinkCoder dashboard placeholder',
      },
    };

    render(<ProjectList projects={[featuredProject, archiveProject]} />);

    expect(screen.getByAltText('D-Sports app preview placeholder')).toBeInTheDocument();
    expect(screen.queryByAltText('LinkCoder dashboard placeholder')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '+ show more (1 projects)' }));
    expect(screen.queryByAltText('LinkCoder dashboard placeholder')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^Show details about LinkCoder/i }));
    expect(screen.getByAltText('LinkCoder dashboard placeholder')).toBeInTheDocument();
  });

  it('opens a full-size media modal when a project image is clicked', () => {
    const featuredProject = {
      ...projects.find((project) => project.id === 'd-sports'),
      media: {
        type: 'image',
        src: '/assets/projects/d-sports-placeholder.png',
        alt: 'D-Sports app preview placeholder',
      },
    };

    render(<ProjectList projects={[featuredProject]} />);

    fireEvent.click(screen.getByAltText('D-Sports app preview placeholder'));

    expect(screen.getByRole('dialog', { name: 'D-Sports app preview placeholder' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /close image preview/i }));
    expect(screen.queryByRole('dialog', { name: 'D-Sports app preview placeholder' })).not.toBeInTheDocument();
  });

  it('lets users cycle modal images for a carousel project', () => {
    const capstoneProject = {
      ...projects.find((project) => project.id === 'automotive-security-capstone'),
      media: [
        { type: 'image', src: '/capstone-loading.png', alt: 'Loading Screen' },
        { type: 'image', src: '/capstone-menu.png', alt: 'Menu Screen' },
        { type: 'image', src: '/capstone-main.png', alt: 'Main Screen' },
      ],
    };

    render(<ProjectList projects={[capstoneProject]} />);

    fireEvent.click(screen.getByAltText('Loading Screen'));
    expect(screen.getByRole('dialog', { name: 'Loading Screen' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /next modal image/i }));
    expect(screen.getByRole('dialog', { name: 'Menu Screen' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /previous modal image/i }));
    expect(screen.getByRole('dialog', { name: 'Loading Screen' })).toBeInTheDocument();
  });

  it('renders a minimal carousel for capstone media and cycles slides', () => {
    const capstoneProject = {
      ...projects.find((project) => project.id === 'automotive-security-capstone'),
      media: [
        { type: 'image', src: '/capstone-loading.png', alt: 'Loading Screen' },
        { type: 'image', src: '/capstone-menu.png', alt: 'Menu Screen' },
        { type: 'image', src: '/capstone-main.png', alt: 'Main Screen' },
      ],
    };

    render(<ProjectList projects={[capstoneProject]} />);

    expect(screen.getByAltText('Loading Screen')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /next media for automotive security capstone/i }));
    expect(screen.getByAltText('Menu Screen')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /previous media for automotive security capstone/i }));
    expect(screen.getByAltText('Loading Screen')).toBeInTheDocument();
  });

  it('shows Render-backed details for the BearHacks backend project', () => {
    const backend = projects.find((project) => project.id === 'bearhacks-backend');

    render(<ProjectList projects={[backend]} />);

    fireEvent.click(screen.getByRole('button', { name: '+ show more (1 projects)' }));

    const detailsButton = screen.getByRole('button', { name: /^Show details about BearHacks Backend/i });

    expect(screen.getByText(/FastAPI backend for BearHacks 2026/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'backend api ↗' })).toHaveAttribute('href', 'https://api.bearhacks.com');

    fireEvent.click(detailsButton);

    expect(screen.getByText('Render-hosted event backend')).toBeInTheDocument();
    expect(screen.getByText('28.4K requests')).toBeInTheDocument();
    expect(screen.getByText('77.2K exported logs')).toBeInTheDocument();
  });

  it('orders visible flagship projects by technical impressiveness', () => {
    const { container } = render(<ProjectList projects={projects} sortMode="impressive" />);

    expect(projectNames(container).slice(0, 3)).toEqual(['FantasyCTF', 'D-Sports', 'Datathon Check-In App']);
  });

  it('orders visible flagship projects by recent activity in both directions', () => {
    const { container, rerender } = render(<ProjectList projects={projects} sortMode="date-desc" />);

    expect(projectNames(container).slice(0, 3)).toEqual(['D-Sports', 'Datathon Check-In App', 'Burpcord']);

    rerender(<ProjectList projects={projects} sortMode="date-asc" />);

    expect(projectNames(container).slice(0, 3)).toEqual([
      'Automotive Security Capstone',
      'Nexus C2',
      'MemoryAnalysis.Powershell',
    ]);
  });

  it('orders visible flagship projects alphabetically in both directions', () => {
    const { container, rerender } = render(<ProjectList projects={projects} sortMode="alpha-asc" />);

    expect(projectNames(container).slice(0, 3)).toEqual(['Automotive Security Capstone', 'BearHacks Web Portals', 'Burpcord']);

    rerender(<ProjectList projects={projects} sortMode="alpha-desc" />);

    expect(projectNames(container).slice(0, 3)).toEqual(['Nexus C2', 'MemoryAnalysis.Powershell', 'FantasyCTF']);
  });

  it('keeps archive expansion available after changing sort mode', () => {
    const extraProjectCount = projects.filter((project) => !project.featured).length;
    const { container } = render(<ProjectList projects={projects} sortMode="alpha-asc" />);

    fireEvent.click(screen.getByRole('button', { name: `+ show more (${extraProjectCount} projects)` }));

    const names = projectNames(container);
    expect(names.slice(0, 3)).toEqual(['Automotive Security Capstone', 'BearHacks Web Portals', 'Burpcord']);
    expect(names.slice(7, 10)).toEqual(['Nexus C2', 'Advent of Code 2025', 'AI-UGC Pipeline']);
  });
});

function projectNames(container) {
  return [...container.querySelectorAll('.project-name')].map((element) => element.textContent);
}
