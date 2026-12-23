import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { resume } from '../data/resume.js';
import { ResumeHeader } from './ResumeHeader.jsx';

describe('ResumeHeader', () => {
  it('renders the current tagline and a download link for the default track', () => {
    render(<ResumeHeader resume={resume} />);

    expect(screen.getByText(resume.tagline)).toBeInTheDocument();

    const downloadLink = screen.getByRole('link', { name: new RegExp(resume.pdfDownload.label, 'i') });
    expect(downloadLink).toHaveAttribute('href', '/resume/Jon_Marien_Resume.pdf');
    expect(downloadLink).toHaveAttribute('target', '_blank');
    expect(downloadLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('shows application security highlights by default', () => {
    render(<ResumeHeader resume={resume} />);

    const highlights = screen.getByRole('region', { name: /application security resume highlights/i });
    expect(within(highlights).getByRole('heading', { name: 'Application Security' })).toBeInTheDocument();
    expect(within(highlights).getByText('23')).toBeInTheDocument();
    expect(within(highlights).getByText(/threat models new features/i)).toBeInTheDocument();
  });

  it('switches track highlights and download target from the track picker', () => {
    render(<ResumeHeader resume={resume} />);

    const picker = screen.getByRole('radiogroup', { name: 'Choose resume track' });
    const pentestOption = within(picker).getByRole('radio', { name: 'pentest' });
    expect(within(picker).getByRole('radio', { name: 'appsec' })).toHaveAttribute('aria-checked', 'true');

    fireEvent.click(pentestOption);

    expect(pentestOption).toHaveAttribute('aria-checked', 'true');
    const highlights = screen.getByRole('region', { name: /penetration testing resume highlights/i });
    expect(within(highlights).getByRole('heading', { name: 'Penetration Testing' })).toBeInTheDocument();
    expect(within(highlights).getByText('22')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: new RegExp(resume.pdfDownload.label, 'i') }),
    ).toHaveAttribute('href', '/resume/Jon_Marien_Resume_Penetration_Testing.pdf');
  });

  it('keeps every resume PDF reachable as a direct download option', () => {
    render(<ResumeHeader resume={resume} />);

    const downloads = screen.getByLabelText('All resume PDFs');

    resume.tracks.forEach((track) => {
      expect(within(downloads).getByRole('link', { name: new RegExp(track.label, 'i') })).toHaveAttribute(
        'href',
        track.pdf.href,
      );
    });
  });
});
