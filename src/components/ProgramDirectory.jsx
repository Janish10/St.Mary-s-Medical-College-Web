export default function ProgramDirectory({ college, onApply, programs = college.keyPrograms }) {
  return (
    <div className="program-directory">
      {programs.map((program, index) => (
        <article className="program-entry scroll-reveal" key={program.name} style={{ animationDelay: `${index % 2 * 100}ms` }}>
          <div className="program-overview">
            <div className="program-facts"><span>{program.badge || program.duration}</span><span>{program.seats}</span></div>
            <h3>{program.name}</h3>
            <p><strong>Eligibility:</strong> {program.eligibility}</p>
          </div>
          <div className="program-detail">
            <h4>Key Highlights</h4>
            <ul>{program.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
            <button type="button" className="institute-text-link" onClick={() => onApply(college.id)}>Enquire Seat for this Program</button>
          </div>
        </article>
      ))}
    </div>
  );
}
