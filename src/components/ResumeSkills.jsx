export function ResumeSkills({ skills, trackLabel }) {
  return (
    <div aria-label={`${trackLabel} resume skills`} className="resume-skills">
      {skills.map((group) => (
        <div className="resume-skill-row" key={group.id}>
          <div className="resume-skill-label">{group.label}</div>
          <div className="resume-skill-tags">
            {group.items.map((item) => (
              <span className="inline-tag" key={`${group.id}-${item}`}>
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
