import { projectAvailability } from './huddle-utils.js'

export default function ProjectCard({ project, onOpen }) {
  const openSpots = projectAvailability(project)

  return (
    <article className="project-card overflow-hidden rounded-2xl border border-huddle-line bg-huddle-surface transition hover:-translate-y-px">
      <div className={`project-cover relative grid h-[108px] place-items-center overflow-hidden ${project.tone}`} aria-hidden="true"><span>{project.stamp}</span><b className={`availability-badge ${openSpots ? 'recruiting' : 'full'}`}>{openSpots ? `${openSpots} ${openSpots === 1 ? 'spot' : 'spots'} open` : 'Full'}</b></div>
      <div className="project-card-main">
        <div className="project-heading"><h3 className="m-0 text-[13px] font-bold">{project.name}</h3><p className="project-owner">{project.owner} <span aria-hidden="true">·</span> {project.members}/{project.teamSize} teammates <span aria-hidden="true">·</span> Due {project.deadline}</p></div>
        <p className="project-summary">{project.summary}</p>
        <div className="role-section mt-auto">
          <div className="role-list flex flex-wrap gap-[5px]">
            {openSpots ? project.roles.filter((role) => role.spots > 0).map((role) => (
              <span className="role-chip" key={role.name}>{role.name} wanted</span>
            )) : <span className="role-chip muted-role">Team complete</span>}
          </div>
        </div>
        <button className="project-open-button" type="button" onClick={() => onOpen(project)}>View project</button>
      </div>
    </article>
  )
}
