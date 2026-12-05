import { useState } from 'react'
import Badge from '../ui/Badge.jsx'
import Button from '../ui/Button.jsx'
import Penguin from '../shared/Penguin.jsx'

export default function PersonCard({ person, onOpen }) {
  const [invited, setInvited] = useState(false)
  const open = person.status === 'Looking for a team'
  const statusClass = person.status === 'On a team' ? 'on-team' : person.status === 'Just browsing' ? 'browsing' : 'seeking'
  const shownSkills = person.skills.slice(0, 3)
  const remainingSkills = person.skills.length - shownSkills.length

  return (
    <article onClick={() => onOpen(person)} className="person-card group flex cursor-pointer flex-col gap-3 rounded-2xl border border-border bg-card p-4 transition hover:-translate-y-0.5 hover:border-frost/60 hover:shadow-float">
      <div className="flex items-center gap-3">
        <div className={`person-avatar grid size-14 shrink-0 place-items-center rounded-2xl ${person.tone}`} aria-hidden="true">
          <Penguin size={42} feet={false} title="" />
        </div>
        <div className="min-w-0">
          <div className="text-h3 truncate">{person.name}</div>
          <div className="text-small font-semibold text-beak">{person.role}</div>
        </div>
      </div>
      <div className="text-small flex items-center gap-1.5 text-muted-foreground">
        <span aria-hidden="true">◷</span>{person.availability}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {shownSkills.map((skill) => <Badge key={skill} variant="tag">{skill}</Badge>)}
        {remainingSkills > 0 && <Badge variant="full">+{remainingSkills}</Badge>}
      </div>
      <div className="mt-auto flex items-center justify-between border-t border-border pt-3">
        <span className={`person-status ${statusClass}`}><i aria-hidden="true" />{open ? 'Open to huddle' : person.status}</span>
        <Button
          size="sm"
          variant={invited ? 'secondary' : 'outline'}
          disabled={!open || invited}
          onClick={(event) => { event.stopPropagation(); setInvited(true); onOpen(person) }}
        >
          {invited ? 'Invited' : 'Invite'}
        </Button>
      </div>
    </article>
  )
}
