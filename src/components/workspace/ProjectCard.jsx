import Badge from '../ui/Badge.jsx'
import Button from '../ui/Button.jsx'
import { projectAvailability } from './huddle-utils.js'

export default function ProjectCard({ project, onOpen }) {
  const openSpots = projectAvailability(project)
  const isFull = !openSpots

  return (
    <article className="project-card group flex min-w-0 flex-col gap-3 rounded-2xl border border-border bg-card p-3.5 transition hover:-translate-y-0.5 hover:border-frost/60 hover:shadow-float">
      <div className={`project-cover relative grid h-28 place-items-center overflow-hidden rounded-xl text-4xl ${project.tone}`}>
        <span className="transition group-hover:scale-110" aria-hidden="true">{project.stamp}</span>
        <Badge variant={isFull ? 'full' : 'open'} className="absolute left-2.5 top-2.5 bg-card/85 backdrop-blur">
          {isFull ? 'Full' : `${openSpots} ${openSpots === 1 ? 'spot' : 'spots'} open`}
        </Badge>
      </div>
      <div className="px-0.5">
        <h3 className="text-h3">{project.name}</h3>
        <div className="text-eyebrow mt-1.5 text-muted-foreground">{project.owner} · Due {project.deadline}</div>
      </div>
      <p className="text-small min-h-9 px-0.5 text-muted-foreground">{project.summary}</p>
      <div className="flex flex-wrap gap-1.5">
        {isFull ? <Badge variant="full">Team complete</Badge> : project.roles.filter((role) => role.spots > 0).map((role) => (
          <Badge key={role.name} variant="wanted">{role.name} wanted</Badge>
        ))}
      </div>
      <Button variant="outline" size="sm" className="mt-auto w-full" onClick={() => onOpen(project)}>
        {isFull ? 'View' : 'View project'}
      </Button>
    </article>
  )
}
