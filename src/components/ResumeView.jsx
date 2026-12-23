import { useState } from 'react';

import { ResumeCredentials } from './ResumeCredentials.jsx';
import { ResumeEducation } from './ResumeEducation.jsx';
import { ResumeHeader } from './ResumeHeader.jsx';
import { ResumeSkills } from './ResumeSkills.jsx';
import { ResumeSummary } from './ResumeSummary.jsx';
import { ResumeTimeline } from './ResumeTimeline.jsx';

export function ResumeView({ resume }) {
  const [activeTrackId, setActiveTrackId] = useState(resume.tracks[0].id);
  const activeTrack = resume.tracks.find((track) => track.id === activeTrackId) ?? resume.tracks[0];

  return (
    <div className="resume-view">
      <ResumeHeader activeTrack={activeTrack} onSelectTrack={setActiveTrackId} resume={resume} />
      <ResumeSubsection title="technical skills">
        <ResumeSkills skills={activeTrack.skills} trackLabel={activeTrack.label} />
      </ResumeSubsection>
      <ResumeSubsection title="experience">
        <ResumeTimeline entries={resume.experience} />
      </ResumeSubsection>
      <ResumeSubsection title="leadership & community">
        <ResumeSummary crossLinkLabel="see community →" entries={resume.leadership} />
      </ResumeSubsection>
      <ResumeSubsection title="security projects">
        <ResumeSummary crossLinkLabel="see projects →" entries={resume.securityProjects} />
      </ResumeSubsection>
      <ResumeSubsection title="software projects">
        <ResumeSummary crossLinkLabel="see projects →" entries={resume.softwareProjects} />
      </ResumeSubsection>
      <ResumeSubsection title="certifications & awards">
        <ResumeCredentials awards={resume.awards} certifications={resume.certifications} />
      </ResumeSubsection>
      <ResumeSubsection title="education">
        <ResumeEducation education={resume.education} />
      </ResumeSubsection>
      <p className="resume-updated">Last updated: {formatLastUpdated(resume.lastUpdated)}</p>
    </div>
  );
}

function ResumeSubsection({ children, title }) {
  return (
    <section className="resume-subsection">
      <h3 className="resume-subsection-title">
        <span aria-hidden="true" className="resume-subsection-marker">
          ./
        </span>
        <span className="resume-subsection-label">{title}</span>
      </h3>
      {children}
    </section>
  );
}

function formatLastUpdated(isoDate) {
  const [year, month, day] = isoDate.split('-');
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${monthNames[Number(month) - 1]} ${day}, ${year}`;
}
