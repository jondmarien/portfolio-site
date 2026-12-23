import { useState } from 'react';

import { ExternalLink } from './ExternalLink.jsx';
import { SegmentedControl } from './SegmentedControl.jsx';

export function ResumeHeader({ resume }) {
  const { defaultTrackId, tracks } = resume;
  const initialTrackId = tracks.some((track) => track.id === defaultTrackId) ? defaultTrackId : tracks[0]?.id;
  const [activeTrackId, setActiveTrackId] = useState(initialTrackId);
  const activeTrack = tracks.find((track) => track.id === activeTrackId) ?? tracks[0];

  return (
    <header className="resume-header">
      <p className="resume-tagline">{resume.tagline}</p>

      <div className="resume-track-picker">
        <span className="resume-track-eyebrow">resume track</span>
        <SegmentedControl
          ariaLabel="Choose resume track"
          className="resume-track-control"
          onChange={setActiveTrackId}
          options={tracks.map((track) => ({ label: track.label, value: track.id }))}
          value={activeTrack.id}
        />
      </div>

      <section aria-label={`${activeTrack.title} resume highlights`} className="resume-highlights">
        <div className="resume-highlights-head">
          <h3 className="resume-highlights-title">{activeTrack.title}</h3>
          <ExternalLink className="resume-download text-link" href={activeTrack.pdf.href}>
            {resume.pdfDownload.label}
            <span aria-hidden="true" className="resume-download-arrow">
              ↓
            </span>
          </ExternalLink>
        </div>
        <p className="resume-highlights-summary">{activeTrack.summary}</p>
        <dl className="resume-stats">
          {activeTrack.stats.map((stat) => (
            <div className="resume-stat" key={`${activeTrack.id}-${stat.label}`}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
        <ul className="resume-highlights-list">
          {activeTrack.focus.map((item) => (
            <li key={`${activeTrack.id}-${item}`}>{item}</li>
          ))}
        </ul>
      </section>

      <div className="resume-downloads" aria-label="All resume PDFs">
        <span className="resume-downloads-label">all tracks</span>
        <div className="resume-downloads-list">
          {tracks.map((track) => {
            const isActive = track.id === activeTrack.id;

            return (
              <ExternalLink
                aria-current={isActive ? 'true' : undefined}
                className={`resume-download-option text-link${isActive ? ' is-active' : ''}`}
                href={track.pdf.href}
                key={track.id}
              >
                {track.label}
                <span className="resume-download-option-ext" aria-hidden="true">
                  .pdf
                </span>
              </ExternalLink>
            );
          })}
        </div>
      </div>
    </header>
  );
}
