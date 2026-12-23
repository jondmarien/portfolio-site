export function ResumeCredentials({ awards = [], certifications = [] }) {
  return (
    <div className="resume-credentials">
      {certifications.map((certification) => (
        <article className="resume-credential" key={certification.id}>
          <div className="resume-credential-header">
            <div className="resume-credential-name">{certification.name}</div>
            <span className={`resume-credential-status is-${certification.status}`}>{certification.statusLabel}</span>
          </div>
          {certification.meta ? <div className="resume-credential-meta">{certification.meta}</div> : null}
        </article>
      ))}
      {awards.map((award) => (
        <article className="resume-credential" key={award.id}>
          <div className="resume-credential-header">
            <div className="resume-credential-name">{award.name}</div>
            <span className="resume-credential-status is-award">award</span>
          </div>
          {award.meta ? <div className="resume-credential-meta">{award.meta}</div> : null}
        </article>
      ))}
    </div>
  );
}
