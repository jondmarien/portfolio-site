export function ResumeCredentials({ credentials }) {
  return (
    <div className="resume-credentials">
      {credentials.map((group) => (
        <div className="resume-credential-row" key={group.id}>
          <div className="resume-credential-label">{group.label}</div>
          <ul className="resume-credential-list">
            {group.items.map((item) => (
              <li key={`${group.id}-${item}`}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
