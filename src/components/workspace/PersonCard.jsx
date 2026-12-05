export default function PersonCard({ person, onOpen }) {
  const statusClass = person.status === 'On a team' ? 'on-team' : person.status === 'Just browsing' ? 'browsing' : 'seeking'

  return (
    <article className="person-card">
      <div className="person-card-main">
        <div className={`person-avatar ${person.tone}`}>{person.initials}</div>
        <div className="person-info min-w-0">
          <button className="person-name-button" type="button" onClick={() => onOpen(person)}>{person.name}</button>
          <p className="person-role">{person.role}</p>
          <p className="person-availability"><span aria-hidden="true">◷</span>{person.availability}</p>
          <div className="skill-list flex flex-wrap gap-[5px]">{person.skills.slice(0, 4).map((skill) => <span key={skill}>{skill}</span>)}</div>
        </div>
      </div>
      <div className="person-card-footer">
        <span className={`person-status ${statusClass}`}>{person.status === 'Looking for a team' ? 'Open to a team' : person.status}</span>
        <button className="secondary-button profile-button" type="button" onClick={() => onOpen(person)}>Invite</button>
      </div>
    </article>
  )
}
