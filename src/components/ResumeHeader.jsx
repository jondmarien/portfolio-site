import { ExternalLink } from './ExternalLink.jsx';
import { SegmentedControl } from './SegmentedControl.jsx';

export function ResumeHeader({ activeTrack, onSelectTrack, resume }) {
  const trackOptions = resume.tracks.map((track) => ({ label: track.label, value: track.id }));

  return (
    <header className="resume-header">
      <div className="resume-identity">
        <p className="resume-name">{resume.name}</p>
        <p className="resume-tagline">{resume.tagline}</p>
        <ul aria-label="Resume contact" className="resume-contacts">
          {resume.contact.map((entry) => (
            <li className="resume-contact" key={entry.id}>
              <ExternalLink className="text-link" href={entry.href}>
                {entry.text}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="resume-track-panel">
        <div className="resume-track-controls">
          <span className="resume-track-label">resume track</span>
          <SegmentedControl
            ariaLabel="Choose resume track"
            className="resume-track-switcher"
            onChange={onSelectTrack}
            options={trackOptions}
            value={activeTrack.id}
          />
        </div>

        <p className="resume-track-tagline">{activeTrack.tagline}</p>

        <dl aria-label={`${activeTrack.label} resume highlights`} className="resume-highlights">
          {activeTrack.highlights.map((highlight) => (
            <div className="resume-highlight" key={`${activeTrack.id}-${highlight.label}`}>
              <dt className="resume-highlight-label">{highlight.label}</dt>
              <dd className="resume-highlight-value">{highlight.value}</dd>
            </div>
          ))}
        </dl>

        <div className="resume-track-actions">
          <ExternalLink className="resume-download" href={activeTrack.pdf.href}>
            <span className="resume-download-command">download pdf</span>
            <span className="resume-download-track">{activeTrack.label}</span>
          </ExternalLink>
          <span className="resume-download-meta">{activeTrack.pdf.meta}</span>
        </div>

        <div aria-label="Every resume PDF" className="resume-download-options">
          <span className="resume-download-options-label">all pdfs</span>
          {resume.tracks.map((track) => (
            <ExternalLink className="resume-download-option" href={track.pdf.href} key={track.id}>
              <span>{track.pdf.label}</span>
              {track.pdf.href === resume.pdfDownload.href ? (
                <span className="resume-download-default">default</span>
              ) : null}
            </ExternalLink>
          ))}
        </div>
      </div>
    </header>
  );
}
