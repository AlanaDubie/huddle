import { useMemo, useState } from 'react'
import ProjectCard from './ProjectCard.jsx'

export default function DiscoverPage({ events, activeEventId, onViewEvent, onOpenProject, onJoinWithCode }) {
  const [search, setSearch] = useState('')
  const query = search.trim().toLowerCase()
  const filteredEvents = useMemo(() => events.filter((event) => (
    `${event.title} ${event.host} ${event.description}`.toLowerCase().includes(query)
  )), [events, query])
  const projects = useMemo(() => events.flatMap((event) => event.projects
    .filter((project) => project.roles.some((role) => role.spots > 0))
    .filter((project) => `${project.name} ${project.summary} ${project.owner} ${project.roles.map((role) => role.name).join(' ')} ${project.skills.join(' ')}`.toLowerCase().includes(query))
    .map((project) => ({ ...project, event }))), [events, query])

  return (
    <div className="discover-page">
      <section className="discover-hero">
        <span className="discover-eyebrow">Find your next huddle</span>
        <h1>Discover people to build with.</h1>
        <p>Browse events and open projects, then find the crew that fits what you want to make.</p>
        <label className="discover-search"><span aria-hidden="true">⌕</span><span className="sr-only">Search events and projects</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search events, projects, roles, or skills" /></label>
        <button className="discover-code-link" type="button" onClick={onJoinWithCode}>Have an invite code? <strong>Join an event</strong></button>
      </section>

      <section className="discover-section" aria-labelledby="discover-events-title">
        <div className="discover-section-heading"><div><h2 id="discover-events-title">Events to explore</h2><p>Find a shared space to meet teammates and get started.</p></div><span>{filteredEvents.length} events</span></div>
        {filteredEvents.length ? <div className="discover-event-grid">
          {filteredEvents.map((event) => <article key={event.id} className={`discover-event-card discover-${event.id}`}>
            <div className="discover-event-art"><span aria-hidden="true">{event.bannerIcon}</span><span className="discover-event-members">{event.memberCount} people</span></div>
            <div className="discover-event-copy"><span className="discover-event-host">{event.host}</span><h3>{event.title}</h3><p>{event.description}</p>
              <div className="discover-event-meta"><span>◷ {event.deadline}</span><span>{event.projects.length} projects</span></div>
              <button type="button" className="discover-event-button" onClick={() => onViewEvent(event.id)}>{event.id === activeEventId ? 'Open event' : 'Explore event'} <span aria-hidden="true">→</span></button>
            </div>
          </article>)}
        </div> : <div className="empty-state"><h3>No events found</h3><p>Try a different name, host, or search term.</p></div>}
      </section>

      <section className="discover-section" aria-labelledby="discover-projects-title">
        <div className="discover-section-heading"><div><h2 id="discover-projects-title">Projects looking for teammates</h2><p>See what a team needs before you open its event.</p></div><span>{projects.length} open</span></div>
        {projects.length ? <div className="project-grid discover-project-grid">{projects.map(({ event, ...project }) => <div className="discover-project-wrap" key={`${event.id}-${project.id}`}><span className="discover-project-event">{event.bannerIcon} {event.title}</span><ProjectCard project={project} onOpen={() => onOpenProject(event.id, project)} /></div>)}</div> : <div className="empty-state"><h3>No open projects match</h3><p>Try another search to see more teams.</p></div>}
      </section>
    </div>
  )
}
