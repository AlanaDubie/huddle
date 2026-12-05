import { useMemo, useState } from 'react'
import './HuddleWorkspace.css'
import BrandMark from '../shared/BrandMark.jsx'
import Dialog from './Dialog.jsx'
import PersonCard from './PersonCard.jsx'
import ProjectCard from './ProjectCard.jsx'
import { initialsFor, projectAvailability } from './huddle-utils.js'

const starterEvents = [
  {
    id: 'cpp-game-jam',
    mark: 'GJ',
    bannerIcon: '🎮',
    announcement: 'Theme reveal Friday at 6 pm. Project deadline is December 5.',
    title: 'CPP Game Jam',
    host: 'CPP Game Dev Club',
    description: 'Find a team, choose a theme, and make something playable together.',
    deadline: 'Dec 5, 2026',
    teamRange: '2–4 people',
    memberCount: 48,
    inviteCode: 'CPP26',
    projects: [
      {
        id: 'moonlight-motel',
        name: 'Moonlight Motel',
        owner: 'Alex Morgan',
        summary: 'A cozy spooky game about running a motel for ghosts.',
        deadline: 'Dec 5',
        teamSize: 4,
        members: 2,
        roles: [{ name: '3D artist', spots: 1 }, { name: 'Sound designer', spots: 1 }],
        skills: ['Unity', 'Blender', 'FMOD'],
        tone: 'lilac',
        stamp: '🌙',
      },
      {
        id: 'tiny-planet',
        name: 'Tiny Planet Delivery',
        owner: 'Jamie Park',
        summary: 'A short puzzle game about packages and tiny planets.',
        deadline: 'Dec 5',
        teamSize: 3,
        members: 2,
        roles: [{ name: 'Programmer', spots: 1 }],
        skills: ['C#', 'Unity', 'Physics'],
        tone: 'blue',
        stamp: '📦',
      },
      {
        id: 'octo-kitchen',
        name: 'Octo Kitchen',
        owner: 'Priya Shah',
        summary: 'Frantic co-op cooking where each player controls an octopus arm.',
        deadline: 'Dec 5',
        teamSize: 4,
        members: 4,
        roles: [],
        skills: ['Godot', 'Game design'],
        tone: 'peach',
        stamp: '🐙',
      },
      {
        id: 'campus-swap',
        name: 'Campus Swap Shelf',
        owner: 'Dee Nguyen',
        summary: 'A campus app for swapping books, clothes, and small finds.',
        deadline: 'Dec 5',
        teamSize: 4,
        members: 2,
        roles: [{ name: 'Product designer', spots: 1 }, { name: 'Frontend developer', spots: 1 }],
        skills: ['Figma', 'React'],
        tone: 'sage',
        stamp: '🌱',
      },
    ],
    people: [
      { id: 'maya', name: 'Maya Chen', initials: 'MC', role: '3D artist', skills: ['Blender', 'ZBrush', 'Substance'], availability: '10 hrs / week', status: 'Looking for a team', tone: 'lilac' },
      { id: 'dev', name: 'Dev Patel', initials: 'DP', role: 'Programmer', skills: ['C#', 'Unity', 'Python'], availability: '5–10 hrs / week', status: 'Looking for a team', tone: 'blue' },
      { id: 'sarah', name: 'Sarah Lee', initials: 'SL', role: 'Sound designer', skills: ['FMOD', 'Ableton'], availability: 'Weekends', status: 'Just browsing', tone: 'peach' },
      { id: 'james', name: 'James Ortiz', initials: 'JO', role: 'UI artist', skills: ['Figma', 'Illustrator'], availability: 'Evenings', status: 'On a team', tone: 'sage' },
    ],
  },
  {
    id: 'winter-build',
    mark: 'WB',
    bannerIcon: '🛠️',
    title: 'Winter Build Weekend',
    host: 'Student Innovation Hub',
    description: 'A weekend to turn a small idea into something people can try.',
    deadline: 'Jan 17, 2027',
    teamRange: '2–5 people',
    memberCount: 31,
    inviteCode: 'BUILD27',
    projects: [
      {
        id: 'quiet-campus',
        name: 'Quiet Campus',
        owner: 'Nora Kim',
        summary: 'Help students find a calm place to study between classes.',
        deadline: 'Jan 17',
        teamSize: 4,
        members: 2,
        roles: [{ name: 'UX designer', spots: 1 }, { name: 'Developer', spots: 1 }],
        skills: ['Figma', 'React'],
        tone: 'sage',
        stamp: '🌿',
      },
      {
        id: 'plant-pal',
        name: 'Plant Pal',
        owner: 'Eli Rivera',
        summary: 'A friendly reminder tool for people learning to care for plants.',
        deadline: 'Jan 17',
        teamSize: 3,
        members: 2,
        roles: [{ name: 'Illustrator', spots: 1 }],
        skills: ['Procreate', 'Mobile design'],
        tone: 'lilac',
        stamp: '🪴',
      },
    ],
    people: [
      { id: 'nora', name: 'Nora Kim', initials: 'NK', role: 'Product designer', skills: ['Figma', 'Research'], availability: 'Weekends', status: 'Looking for a team', tone: 'lilac' },
      { id: 'eli', name: 'Eli Rivera', initials: 'ER', role: 'Illustrator', skills: ['Procreate', 'Branding'], availability: '5 hrs / week', status: 'Just browsing', tone: 'peach' },
      { id: 'mira', name: 'Mira Johnson', initials: 'MJ', role: 'Developer', skills: ['React', 'TypeScript'], availability: '10 hrs / week', status: 'Looking for a team', tone: 'blue' },
    ],
  },
  {
    id: 'creative-jam',
    mark: 'CJ',
    bannerIcon: '🎨',
    title: 'Creative Jam',
    host: 'Art & Design Club',
    description: 'Make a small creative project with people from across campus.',
    deadline: 'Feb 13, 2027',
    teamRange: '2–5 people',
    memberCount: 22,
    inviteCode: 'CREATE27',
    projects: [
      {
        id: 'leaf-letters',
        name: 'Leaf Letters',
        owner: 'Sam Rivera',
        summary: 'An animated typography zine about the changing seasons.',
        deadline: 'Feb 13',
        teamSize: 3,
        members: 2,
        roles: [{ name: 'Animator', spots: 1 }],
        skills: ['After Effects', 'Typography'],
        tone: 'peach',
        stamp: '✦',
      },
    ],
    people: [
      { id: 'sam', name: 'Sam Rivera', initials: 'SR', role: 'Animator', skills: ['After Effects', 'Motion'], availability: 'Evenings', status: 'Looking for a team', tone: 'peach' },
      { id: 'june', name: 'June Park', initials: 'JP', role: 'Writer', skills: ['Copywriting', 'Editing'], availability: 'Weekends', status: 'Just browsing', tone: 'lilac' },
    ],
  },
]

const statusOptions = ['Just browsing', 'Looking for a team']

export default function HuddleWorkspace({ user, onSignOut }) {
  const [events, setEvents] = useState(starterEvents)
  const [activeEventId, setActiveEventId] = useState(starterEvents[0].id)
  const [activeTab, setActiveTab] = useState('projects')
  const [eventStatuses, setEventStatuses] = useState({})
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('')
  const [skillFilter, setSkillFilter] = useState('')
  const [availabilityFilter, setAvailabilityFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedPerson, setSelectedPerson] = useState(null)
  const [projectFormOpen, setProjectFormOpen] = useState(false)
  const [joinFormOpen, setJoinFormOpen] = useState(false)
  const [profileFormOpen, setProfileFormOpen] = useState(false)
  const [joinError, setJoinError] = useState('')
  const [notice, setNotice] = useState('')
  const [dismissedAnnouncements, setDismissedAnnouncements] = useState([])
  const [sentRequests, setSentRequests] = useState([])
  const [sentInvites, setSentInvites] = useState([])
  const [profile, setProfile] = useState(() => ({
    name: user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Huddle member',
    bio: 'Here to meet good people and make something together.',
    role: 'Maker',
    skills: 'Collaboration, ideas',
    availability: 'Weekends',
    experience: 'Just getting started',
    interests: 'Games, creative projects',
    link: '',
  }))
  const activeEvent = events.find((event) => event.id === activeEventId) || events[0]
  const emailInitials = initialsFor(profile.name)
  const userStatus = eventStatuses[activeEvent.id] || 'Just browsing'

  const availableRoles = useMemo(() => [...new Set(activeEvent.projects.flatMap((project) => project.roles.filter((role) => role.spots > 0).map((role) => role.name)))].sort(), [activeEvent.projects])
  const peopleRoles = useMemo(() => [...new Set(activeEvent.people.map((person) => person.role))].sort(), [activeEvent.people])
  const availableSkills = useMemo(() => [...new Set(activeEvent.projects.flatMap((project) => project.skills))].sort(), [activeEvent.projects])
  const availabilities = useMemo(() => [...new Set(activeEvent.people.map((person) => person.availability))].sort(), [activeEvent.people])

  const filteredProjects = useMemo(() => activeEvent.projects.filter((project) => {
    const searchable = `${project.name} ${project.summary} ${project.owner} ${project.roles.map((role) => role.name).join(' ')} ${project.skills.join(' ')}`.toLowerCase()
    return searchable.includes(search.toLowerCase())
      && (!roleFilter || project.roles.some((role) => role.name === roleFilter && role.spots > 0))
      && (!skillFilter || project.skills.includes(skillFilter))
  }), [activeEvent.projects, search, roleFilter, skillFilter])

  const filteredPeople = useMemo(() => activeEvent.people.filter((person) => {
    const searchable = `${person.name} ${person.role} ${person.skills.join(' ')}`.toLowerCase()
    return searchable.includes(search.toLowerCase())
      && (!roleFilter || person.role === roleFilter)
      && (!skillFilter || person.skills.includes(skillFilter))
      && (!availabilityFilter || person.availability === availabilityFilter)
      && (!statusFilter || person.status === statusFilter)
  }), [activeEvent.people, search, roleFilter, skillFilter, availabilityFilter, statusFilter])

  function resetFilters() {
    setSearch('')
    setRoleFilter('')
    setSkillFilter('')
    setAvailabilityFilter('')
    setStatusFilter('')
  }

  function changeEvent(eventId) {
    setActiveEventId(eventId)
    resetFilters()
    setSelectedProject(null)
    setSelectedPerson(null)
    setNotice('')
  }

  async function copyInviteCode() {
    try {
      await navigator.clipboard.writeText(activeEvent.inviteCode)
      setNotice(`Invite code ${activeEvent.inviteCode} copied.`)
    } catch {
      setNotice(`Share this event code: ${activeEvent.inviteCode}`)
    }
  }

  function submitJoinEvent(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const code = String(form.get('inviteCode') || '').trim().toUpperCase()
    const match = starterEvents.find((item) => item.inviteCode === code)
    if (!match) {
      setJoinError('We couldn’t find that event code. Check the code and try again.')
      return
    }
    if (!events.some((item) => item.id === match.id)) setEvents((current) => [...current, match])
    changeEvent(match.id)
    setJoinFormOpen(false)
    setJoinError('')
    setNotice(`You’re viewing ${match.title}. This preview doesn’t save event membership.`)
  }

  function submitProject(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const newProject = {
      id: `project-${Date.now()}`,
      name: String(form.get('projectName')).trim(),
      owner: profile.name,
      summary: String(form.get('description')).trim(),
      deadline: String(form.get('deadline')).trim(),
      teamSize: Number(form.get('teamSize')),
      members: 1,
      roles: String(form.get('roles')).split(',').map((name) => name.trim()).filter(Boolean).map((name) => ({ name, spots: 1 })),
      skills: String(form.get('skills')).split(',').map((name) => name.trim()).filter(Boolean),
      tone: 'sage',
      stamp: String(form.get('projectName')).trim().split(/\s+/).slice(0, 2).map((word) => word[0]).join('').toUpperCase(),
    }
    setEvents((current) => current.map((item) => item.id === activeEvent.id ? { ...item, projects: [newProject, ...item.projects] } : item))
    setProjectFormOpen(false)
    resetFilters()
    setActiveTab('projects')
    setNotice('Project added to this preview. It isn’t saved to your account yet.')
  }

  function sendRequest(project) {
    setSentRequests((current) => current.includes(project.id) ? current : [...current, project.id])
    setNotice(projectAvailability(project) ? 'Your request is saved in this preview.' : 'You’re on the waitlist in this preview.')
  }

  function invitePerson(person) {
    setSentInvites((current) => current.includes(person.id) ? current : [...current, person.id])
    setNotice(`Invite prepared for ${person.name}. It isn’t sent or saved yet.`)
  }

  function submitProfile(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setProfile({
      name: String(form.get('name')).trim(),
      bio: String(form.get('bio')).trim(),
      role: String(form.get('role')).trim(),
      skills: String(form.get('skills')).trim(),
      availability: String(form.get('availability')).trim(),
      experience: String(form.get('experience')).trim(),
      interests: String(form.get('interests')).trim(),
      link: String(form.get('link')).trim(),
    })
    setProfileFormOpen(false)
    setNotice('Profile updated in this preview. It isn’t saved to your account yet.')
  }

  async function signOut() {
    const error = await onSignOut()
    if (error) setNotice(error.message)
  }

  return (
    <div className="workspace-shell grid min-h-screen grid-cols-[76px_minmax(0,1fr)] bg-huddle-bg font-sans text-huddle-ink">
      <aside className="workspace-sidebar sticky top-0 flex h-screen flex-col items-center gap-2.5 border-r border-huddle-line bg-huddle-rail py-3">
        <button className={`workspace-brand ${activeTab === 'projects' ? 'active' : ''}`} type="button" aria-label="Open projects" title="Projects" onClick={() => { setActiveTab('projects'); resetFilters() }}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" /><path d="M3.8 10h16.4" /></svg>
          <span>Projects</span>
        </button>
        <span className="sidebar-divider" aria-hidden="true" />
        <nav className="event-navigation" aria-label="Your events">
          {events.map((event) => (
            <button className={`event-nav-item event-${event.id} ${event.id === activeEvent.id ? 'active' : ''}`} type="button" key={event.id} title={event.title} aria-label={`${event.title}, ${event.memberCount} participants`} onClick={() => changeEvent(event.id)} aria-current={event.id === activeEvent.id ? 'page' : undefined}>
              <span className="event-mark">{event.bannerIcon}</span><span className="event-nav-copy"><strong>{event.title}</strong><small>{event.memberCount} participants</small></span>
            </button>
          ))}
        </nav>
        <span className="sidebar-divider" aria-hidden="true" />
        <div className="sidebar-actions"><button className="join-event-button" type="button" title="Join an event" aria-label="Join an event" onClick={() => setJoinFormOpen(true)}><span aria-hidden="true">+</span></button></div>
        <div className="sidebar-bottom">
          <button className="rail-profile" type="button" aria-label="Edit your profile" title="Your profile" onClick={() => setProfileFormOpen(true)}><img className="member-avatar penguin-avatar" src="/penguin-icon.png" alt="" /></button>
          <div className="member-copy"><strong>{profile.name}</strong><small>Huddle member</small></div>
          <button className="member-menu-button" type="button" aria-label="Edit your profile" onClick={() => setProfileFormOpen(true)}>Edit</button>
          <button className="signout-button" type="button" aria-label="Sign out" title="Sign out" onClick={signOut}>↪</button>
        </div>
      </aside>

      <main className="workspace-main flex min-w-0 flex-col">
        <header className="workspace-topbar flex min-h-[60px] items-center border-b border-huddle-line bg-huddle-surface">
          <strong className="topbar-event-name">{activeEvent.title}</strong>
          <nav className="workspace-tabs" aria-label="Event content">
            <button type="button" className={activeTab === 'projects' ? 'active' : ''} onClick={() => { setActiveTab('projects'); resetFilters() }} aria-current={activeTab === 'projects' ? 'page' : undefined}>Projects</button>
            <button type="button" className={activeTab === 'people' ? 'active' : ''} onClick={() => { setActiveTab('people'); resetFilters() }} aria-current={activeTab === 'people' ? 'page' : undefined}>People</button>
          </nav>
          <div className="mobile-brand"><BrandMark /><span>huddle</span></div>
          <div className="preview-label"><span className="preview-dot" /> Preview workspace <span className="preview-divider">·</span> Sample content</div>
          <button className="mobile-profile-button" type="button" onClick={() => setProfileFormOpen(true)} aria-label="Edit profile"><span className="member-avatar">{emailInitials}</span></button>
          <label className="mobile-event-picker"><span className="sr-only">Choose an event</span><select value={activeEvent.id} onChange={(event) => changeEvent(event.target.value)}>{events.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label>
          <button className="mobile-join-button" type="button" onClick={() => setJoinFormOpen(true)}>Join event</button>
          <button className="primary-button new-project-button" type="button" onClick={() => setProjectFormOpen(true)}>+ New project</button>
        </header>

        <div className="workspace-content">
          {activeEvent.announcement && !dismissedAnnouncements.includes(activeEvent.id) && <div className="event-announcement"><span aria-hidden="true">📣</span><p><strong>Organizer update</strong> {activeEvent.announcement}</p><button type="button" aria-label="Dismiss announcement" onClick={() => setDismissedAnnouncements((current) => [...current, activeEvent.id])}>×</button></div>}
          <section className={`event-banner relative overflow-hidden rounded-2xl text-white banner-${activeEvent.id}`} aria-labelledby="active-event-title">
            <span className="banner-art" aria-hidden="true">{activeEvent.bannerIcon}</span>
            <button className="copy-code-button" type="button" onClick={copyInviteCode}>Copy invite code</button>
            <div className="event-banner-main">
              <div className="event-emblem" aria-hidden="true">{activeEvent.bannerIcon}</div>
              <div className="event-context-copy">
                <p className="host-name">{activeEvent.host}</p>
                <h1 id="active-event-title">{activeEvent.title}</h1>
                <p className="event-description">{activeEvent.description}</p>
                <div className="event-badges"><span>Due {activeEvent.deadline}</span><span>Teams of {activeEvent.teamRange}</span><span>{activeEvent.memberCount} participants</span></div>
              </div>
            </div>
          </section>
          <section className="event-status-strip flex items-center justify-between rounded-xl bg-huddle-select" aria-label={`Your status in ${activeEvent.title}`}>
            <div className="status-explainer"><strong>Your status in this event</strong><span>Choose how you want to take part. Only people in {activeEvent.title} can see this.</span></div>
            <div className="status-control"><label className="sr-only" htmlFor="event-status">Your event status</label><select id="event-status" value={userStatus} onChange={(event) => setEventStatuses((current) => ({ ...current, [activeEvent.id]: event.target.value }))}>{statusOptions.map((status) => <option key={status}>{status}</option>)}</select></div>
          </section>

          <section className="discovery-section" aria-labelledby="directory-heading">
            <div className="directory-heading-row">
              <div><h2 id="directory-heading">{activeTab === 'projects' ? 'Projects looking for teammates' : `People in ${activeEvent.title}`}</h2><p>{activeTab === 'projects' ? 'See what teams need before you decide where to jump in.' : 'Find collaborators by role, skills, and availability.'}</p></div>
              <span className="results-count">{activeTab === 'projects' ? `${filteredProjects.length} projects` : `${filteredPeople.length} people`}</span>
            </div>

            <div className="directory-toolbar">
              <label className="search-field"><span className="search-icon" aria-hidden="true" /><span className="sr-only">Search {activeTab}</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={activeTab === 'projects' ? 'Search projects, roles, or skills' : 'Search people, roles, or skills'} /></label>
              <label className="filter-field"><span className="sr-only">Filter by role</span><select value={roleFilter} onChange={(event) => setRoleFilter(event.target.value)}><option value="">All roles</option>{(activeTab === 'projects' ? availableRoles : peopleRoles).map((role) => <option key={role}>{role}</option>)}</select></label>
              <label className="filter-field"><span className="sr-only">Filter by skill</span><select value={skillFilter} onChange={(event) => setSkillFilter(event.target.value)}><option value="">All skills</option>{availableSkills.map((skill) => <option key={skill}>{skill}</option>)}</select></label>
              {activeTab === 'people' && <label className="filter-field"><span className="sr-only">Filter by availability</span><select value={availabilityFilter} onChange={(event) => setAvailabilityFilter(event.target.value)}><option value="">Any availability</option>{availabilities.map((availability) => <option key={availability}>{availability}</option>)}</select></label>}
              {activeTab === 'people' && <label className="filter-field status-filter"><span className="sr-only">Filter by status</span><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option value="">Any status</option><option>Looking for a team</option><option>Just browsing</option><option>On a team</option></select></label>}
            </div>

            {activeTab === 'projects' ? (
              filteredProjects.length ? <div className="project-grid grid gap-3">{filteredProjects.map((project) => <ProjectCard key={project.id} project={project} onOpen={setSelectedProject} />)}</div>
                : <div className="empty-state"><h3>No projects match those filters</h3><p>Try another role or skill, or clear the search.</p><button className="secondary-button" type="button" onClick={resetFilters}>Clear filters</button></div>
            ) : (
              filteredPeople.length ? <div className="people-list">{filteredPeople.map((person) => <PersonCard key={person.id} person={person} onOpen={setSelectedPerson} />)}</div>
                : <div className="empty-state"><h3>No people match those filters</h3><p>Try another role, skill, or availability.</p><button className="secondary-button" type="button" onClick={resetFilters}>Clear filters</button></div>
            )}
          </section>
          <footer className="preview-footnote">Sample content and actions in this preview are not saved to Supabase.</footer>
        </div>
      </main>

      {notice && <div className="workspace-toast" role="status"><span>{notice}</span><button type="button" aria-label="Dismiss message" onClick={() => setNotice('')}>×</button></div>}

      {selectedProject && <Dialog title={selectedProject.name} description={selectedProject.summary} onClose={() => setSelectedProject(null)} className="project-dialog">
        <div className="dialog-facts"><span>Started by <strong>{selectedProject.owner}</strong></span><span>Due <strong>{selectedProject.deadline}</strong></span><span><strong>{selectedProject.members} / {selectedProject.teamSize}</strong> teammates</span></div>
        <div className="dialog-section"><h3>Roles needed</h3>{projectAvailability(selectedProject) ? <ul className="dialog-role-list">{selectedProject.roles.filter((role) => role.spots > 0).map((role) => <li key={role.name}><span>{role.name}</span><strong>{role.spots} open</strong></li>)}</ul> : <p>This team has filled its roles. You can still join the waitlist.</p>}</div>
        <div className="dialog-section"><h3>Skills on the team</h3><div className="skill-list">{selectedProject.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>
        <button className="primary-button dialog-primary" type="button" onClick={() => sendRequest(selectedProject)} disabled={sentRequests.includes(selectedProject.id)}>{sentRequests.includes(selectedProject.id) ? 'Request saved in preview' : projectAvailability(selectedProject) ? 'Request to join' : 'Join waitlist'}</button>
        <p className="dialog-note">Your request is only saved in this preview.</p>
      </Dialog>}

      {selectedPerson && <Dialog title={selectedPerson.name} description={`${selectedPerson.role} · ${selectedPerson.availability}`} onClose={() => setSelectedPerson(null)} className="person-dialog">
        <div className={`person-avatar dialog-avatar ${selectedPerson.tone}`}>{selectedPerson.initials}</div>
        <div className="person-detail-status"><span className="micro-label">Event status</span><span className={`person-status ${selectedPerson.status === 'On a team' ? 'on-team' : selectedPerson.status === 'Just browsing' ? 'browsing' : 'seeking'}`}>{selectedPerson.status}</span></div>
        <div className="dialog-section"><h3>Skills</h3><div className="skill-list">{selectedPerson.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>
        {selectedPerson.status === 'Looking for a team' ? <button className="primary-button dialog-primary" type="button" onClick={() => invitePerson(selectedPerson)} disabled={sentInvites.includes(selectedPerson.id)}>{sentInvites.includes(selectedPerson.id) ? 'Invite prepared' : 'Invite to a project'}</button> : <p className="dialog-note">This participant isn’t currently looking for a team.</p>}
      </Dialog>}

      {projectFormOpen && <Dialog title="Create a project" description="Share what you’re making and who you still need." onClose={() => setProjectFormOpen(false)}>
        <form className="workspace-form" onSubmit={submitProject}>
          <label>Project name<input name="projectName" required maxLength={60} placeholder="e.g. Moonlight Motel" /></label>
          <label>Short description<textarea name="description" required maxLength={180} rows="3" placeholder="What are you making?" /></label>
          <div className="form-two-col"><label>Deadline<input name="deadline" required placeholder="e.g. Dec 5" /></label><label>Team size<input name="teamSize" type="number" min="2" max="12" defaultValue="4" required /></label></div>
          <label>Roles needed<input name="roles" required placeholder="3D artist, sound designer" /><small>Separate roles with commas. Each role starts with one open spot.</small></label>
          <label>Skills<input name="skills" placeholder="Unity, Blender, FMOD" /><small>Optional; separate skills with commas.</small></label>
          <button className="primary-button dialog-primary" type="submit">Add project to preview</button>
        </form>
      </Dialog>}

      {joinFormOpen && <Dialog title="Join an event" description="Enter the invite code shared by the organizer." onClose={() => { setJoinFormOpen(false); setJoinError('') }}>
        <form className="workspace-form" onSubmit={submitJoinEvent}>
          <label>Event invite code<input name="inviteCode" autoFocus autoComplete="off" placeholder="e.g. CPP26" required onChange={() => setJoinError('')} /></label>
          {joinError && <p className="form-error" role="alert">{joinError}</p>}
          <button className="primary-button dialog-primary" type="submit">Find event</button>
          <p className="dialog-note">For this preview, try CPP26, BUILD27, or CREATE27.</p>
        </form>
      </Dialog>}

      {profileFormOpen && <Dialog title="Your Huddle profile" description="A little context helps people find the right teammate." onClose={() => setProfileFormOpen(false)}>
        <form className="workspace-form" onSubmit={submitProfile}>
          <label>Name<input name="name" required maxLength={60} defaultValue={profile.name} /></label>
          <label>Short bio<textarea name="bio" maxLength={180} rows="3" defaultValue={profile.bio} /></label>
          <div className="form-two-col"><label>Role<input name="role" defaultValue={profile.role} /></label><label>Availability<input name="availability" defaultValue={profile.availability} /></label></div>
          <label>Skills<input name="skills" defaultValue={profile.skills} /><small>Separate skills with commas.</small></label>
          <div className="form-two-col"><label>Experience<input name="experience" defaultValue={profile.experience} /></label><label>Interests<input name="interests" defaultValue={profile.interests} /></label></div>
          <label>Portfolio link <span className="optional-label">Optional</span><input name="link" type="url" placeholder="https://" defaultValue={profile.link} /></label>
          <button className="primary-button dialog-primary" type="submit">Save in preview</button>
          <p className="dialog-note">Profile edits in this preview are not saved to your account.</p>
        </form>
      </Dialog>}
    </div>
  )
}
