import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { resume } from '../data/resume.js';
import { ResumeView } from './ResumeView.jsx';

describe('ResumeHeader', () => {
  it('renders the tagline and public contact links', () => {
    render(<ResumeView resume={resume} />);

    expect(screen.getByText(resume.tagline)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'jon@chron0.tech' })).toHaveAttribute('href', 'mailto:jon@chron0.tech');
    expect(screen.getByRole('link', { name: 'linkedin.com/in/jondmarien' })).toHaveAttribute(
      'href',
      'https://linkedin.com/in/jondmarien',
    );
  });

  it('defaults to the AppSec track and its canonical PDF', () => {
    render(<ResumeView resume={resume} />);

    const switcher = screen.getByRole('radiogroup', { name: 'Choose resume track' });
    expect(within(switcher).getByRole('radio', { name: 'appsec' })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('link', { name: /download pdf/i })).toHaveAttribute('href', '/resume/Jon_Marien_Resume.pdf');
    expect(screen.getByRole('link', { name: /download pdf/i })).toHaveAttribute('target', '_blank');
  });

  it('switches the highlighted track, download target, highlights, and skills together', () => {
    render(<ResumeView resume={resume} />);

    const switcher = screen.getByRole('radiogroup', { name: 'Choose resume track' });
    fireEvent.click(within(switcher).getByRole('radio', { name: 'pentest' }));

    expect(within(switcher).getByRole('radio', { name: 'pentest' })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('link', { name: /download pdf/i })).toHaveAttribute(
      'href',
      '/resume/Jon_Marien_Resume_Penetration_Testing.pdf',
    );
    expect(screen.getByText(/Web and API penetration testing against systems I also build/)).toBeInTheDocument();
    expect(screen.getByLabelText('pentest resume highlights')).toHaveTextContent(/CTF challenges designed/);
    expect(screen.getByLabelText('pentest resume skills')).toHaveTextContent('SQL Injection');
    expect(screen.queryByLabelText('appsec resume skills')).not.toBeInTheDocument();
  });

  it('lists every resume PDF as a direct download', () => {
    render(<ResumeView resume={resume} />);

    const options = screen.getByLabelText('Every resume PDF');

    expect(within(options).getByRole('link', { name: /appsec pdf/i })).toHaveAttribute(
      'href',
      '/resume/Jon_Marien_Resume.pdf',
    );
    expect(within(options).getByRole('link', { name: /software eng pdf/i })).toHaveAttribute(
      'href',
      '/resume/Jon_Marien_Resume_Software_Engineering.pdf',
    );
    expect(within(options).getByRole('link', { name: /pentest pdf/i })).toHaveAttribute(
      'href',
      '/resume/Jon_Marien_Resume_Penetration_Testing.pdf',
    );
    expect(within(options).getByRole('link', { name: /swe \+ leadership pdf/i })).toHaveAttribute(
      'href',
      '/resume/Jon_Marien_Resume_Software_Engineering_Leadership.pdf',
    );
    expect(within(options).getByText('default')).toBeInTheDocument();
  });
});
