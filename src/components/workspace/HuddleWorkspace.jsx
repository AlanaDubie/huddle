import { useEffect, useMemo, useState } from 'react'
import './HuddleWorkspace.css'
import Dialog from './Dialog.jsx'
import DiscoverPage from './DiscoverPage.jsx'
import Penguin from '../shared/Penguin.jsx'
import PersonCard from './PersonCard.jsx'
import ProjectCard from './ProjectCard.jsx'
import { projectAvailability } from './huddle-utils.js'
import { supabase } from '../../utils/supabase.js'

function projectFromRow(row) {
  return {
    id: row.id,
    name: row.name,
    owner: row.owner_name,
    summary: row.description,
    deadline: row.deadline,
    teamSize: row.team_size,
    members: row.member_count,
    roles: Array.isArray(row.roles) ? row.roles : [],
    skills: Array.isArray(row.skills) ? row.skills : [],
    tone: row.tone || 'sage',
    stamp: row.stamp || '✦',
  }
}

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
    teams: 17,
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
    teams: 11,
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
    teams: 8,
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
  const [activePage, setActivePage] = useState('event')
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
  const [profileLoadState, setProfileLoadState] = useState('loading')
  const [joinError, setJoinError] = useState('')
  const [notice, setNotice] = useState('')
  const [inviteCodeCopied, setInviteCodeCopied] = useState(false)
  const [projectSaving, setProjectSaving] = useState(false)
  const [profileSaving, setProfileSaving] = useState(false)
  const [joinSaving, setJoinSaving] = useState(false)
  const [eventStatusSaving, setEventStatusSaving] = useState(false)
  const [requestSavingId, setRequestSavingId] = useState('')
  const [dismissedAnnouncements, setDismissedAnnouncements] = useState([])
  const [sentRequests, setSentRequests] = useState([])
  const [sentInvites, setSentInvites] = useState([])
  const [profile, setProfile] = useState(() => ({
    name: user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Huddle member',
    bio: '',
    role: '',
    skills: '',
    availability: '',
    experience: '',
    interests: '',
    link: '',
  }))
  const activeEvent = events.find((event) => event.id === activeEventId) || events[0]
  const userStatus = eventStatuses[activeEvent.id] || 'Just browsing'

  useEffect(() => {
    let cancelled = false
    async function loadUserData() {
      setProfileLoadState('loading')
      const [projectsResult, profileResult, membershipsResult, requestsResult, invitesResult] = await Promise.all([
        supabase.from('projects').select('*').order('created_at', { ascending: false }),
        supabase.from('user_profiles').select('*').eq('id', user.id).maybeSingle(),
        supabase.from('event_memberships').select('event_slug,status').eq('user_id', user.id),
        supabase.from('project_requests').select('project_id').eq('applicant_id', user.id),
        supabase.from('team_invites').select('invitee_id').eq('inviter_id', user.id),
      ])
      if (cancelled) return
      const errors = [projectsResult.error, membershipsResult.error, requestsResult.error, invitesResult.error].filter(Boolean)
      if (errors.length) setNotice(`Some Huddle data could not load. Check your Supabase schema and RLS setup: ${errors[0].message}`)
      if (profileResult.error) setNotice(`Your profile could not load: ${profileResult.error.message}`)
      const savedRows = projectsResult.data || []
      setEvents((current) => current.map((event) => {
        const loadedForEvent = savedRows.filter((row) => row.event_slug === event.id).map(projectFromRow)
        const loadedIds = new Set(loadedForEvent.map((project) => project.id))
        return { ...event, projects: [...loadedForEvent, ...event.projects.filter((project) => !loadedIds.has(project.id))] }
      }))
      if (profileResult.data) {
        const row = profileResult.data
        setProfile({ name: row.name, bio: row.bio, role: row.role, skills: (row.skills || []).join(', '), availability: row.availability, experience: row.experience, interests: (row.interests || []).join(', '), link: row.portfolio_url })
      }
      setProfileLoadState(profileResult.data ? 'ready' : 'required')
      setEventStatuses(Object.fromEntries((membershipsResult.data || []).map((membership) => [membership.event_slug, membership.status])))
      setSentRequests((requestsResult.data || []).map((request) => String(request.project_id)))
      setSentInvites((invitesResult.data || []).map((invite) => invite.invitee_id))
    }
    loadUserData()
    return () => { cancelled = true }
  }, [user?.id])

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
    setActivePage('event')
    resetFilters()
    setSelectedProject(null)
    setSelectedPerson(null)
    setNotice('')
  }

  async function copyInviteCode() {
    const code = activeEvent.inviteCode
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code)
      } else {
        throw new Error('Clipboard access is unavailable')
      }
      setInviteCodeCopied(true)
      window.setTimeout(() => setInviteCodeCopied(false), 1800)
      setNotice(`Invite code ${code} copied.`)
    } catch {
      const field = document.createElement('textarea')
      field.value = code
      field.setAttribute('readonly', '')
      field.style.position = 'fixed'
      field.style.opacity = '0'
      document.body.appendChild(field)
      field.select()
      let copied
      try { copied = document.execCommand('copy') } catch { copied = false }
      field.remove()
      if (copied) {
        setInviteCodeCopied(true)
        window.setTimeout(() => setInviteCodeCopied(false), 1800)
        setNotice(`Invite code ${code} copied.`)
      } else {
        setNotice(`Copy the event code: ${code}`)
      }
    }
  }

  async function submitJoinEvent(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const code = String(form.get('inviteCode') || '').trim().toUpperCase()
    const match = starterEvents.find((item) => item.inviteCode === code)
    if (!match) {
      setJoinError('We couldn’t find that event code. Check the code and try again.')
      return
    }
    setJoinSaving(true)
    const { error } = await supabase.from('event_memberships').upsert({
      user_id: user.id,
      event_slug: match.id,
      status: eventStatuses[match.id] || 'Just browsing',
    }, { onConflict: 'user_id,event_slug' })
    setJoinSaving(false)
    if (error) {
      setJoinError(`Could not join this event: ${error.message}`)
      return
    }
    if (!events.some((item) => item.id === match.id)) setEvents((current) => [...current, match])
    setEventStatuses((current) => ({ ...current, [match.id]: current[match.id] || 'Just browsing' }))
    changeEvent(match.id)
    setJoinFormOpen(false)
    setJoinError('')
    setNotice(`You joined ${match.title}.`)
  }

  async function submitProject(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const draft = {
      name: String(form.get('projectName')).trim(),
      owner_name: profile.name,
      description: String(form.get('description')).trim(),
      deadline: String(form.get('deadline')).trim(),
      team_size: Number(form.get('teamSize')),
      member_count: 1,
      roles: String(form.get('roles')).split(',').map((name) => name.trim()).filter(Boolean).map((name) => ({ name, spots: 1 })),
      skills: String(form.get('skills')).split(',').map((name) => name.trim()).filter(Boolean),
      tone: 'sage',
      stamp: String(form.get('projectName')).trim().split(/\s+/).slice(0, 2).map((word) => word[0]).join('').toUpperCase(),
      event_slug: activeEvent.id,
      created_by: user.id,
    }
    setProjectSaving(true)
    setNotice('')
    try {
      const { data, error } = await supabase.from('projects').insert(draft).select().single()
      if (error) throw error
      const newProject = projectFromRow(data)
      setEvents((current) => current.map((item) => item.id === activeEvent.id ? { ...item, projects: [newProject, ...item.projects] } : item))
      setProjectFormOpen(false)
      resetFilters()
      setActivePage('event')
      setActiveTab('projects')
      setNotice('Project saved. It’s now visible in this event.')
    } catch (error) {
      setNotice(`Could not save your project: ${error.message}`)
    } finally {
      setProjectSaving(false)
    }
  }

  async function sendRequest(project) {
    const requestStatus = projectAvailability(project) ? 'pending' : 'waitlisted'
    setRequestSavingId(String(project.id))
    try {
      const { error } = await supabase.from('project_requests').upsert({
        project_id: String(project.id),
        event_slug: activeEvent.id,
        project_name: project.name,
        applicant_id: user.id,
        request_status: requestStatus,
      }, { onConflict: 'project_id,applicant_id' })
      if (error) throw error
      setSentRequests((current) => current.includes(String(project.id)) ? current : [...current, String(project.id)])
      setNotice(requestStatus === 'pending' ? 'Your request to join was saved.' : 'You were added to the project waitlist.')
    } catch (error) {
      setNotice(`Could not save your request: ${error.message}`)
    } finally {
      setRequestSavingId('')
    }
  }

  async function invitePerson(person) {
    setRequestSavingId(`invite-${person.id}`)
    try {
      const { error } = await supabase.from('team_invites').upsert({
        event_slug: activeEvent.id,
        invitee_id: String(person.id),
        invitee_name: person.name,
        inviter_id: user.id,
      }, { onConflict: 'event_slug,invitee_id,inviter_id' })
      if (error) throw error
      setSentInvites((current) => current.includes(String(person.id)) ? current : [...current, String(person.id)])
      setNotice(`Invite saved for ${person.name}. Sending a notification is not connected yet.`)
    } catch (error) {
      setNotice(`Could not save this invite: ${error.message}`)
    } finally {
      setRequestSavingId('')
    }
  }

  async function submitProfile(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const updatedProfile = {
      name: String(form.get('name')).trim(),
      bio: String(form.get('bio')).trim(),
      role: String(form.get('role')).trim(),
      skills: String(form.get('skills')).trim(),
      availability: String(form.get('availability')).trim(),
      experience: String(form.get('experience')).trim(),
      interests: String(form.get('interests')).trim(),
      link: String(form.get('link')).trim(),
    }
    setProfileSaving(true)
    try {
      const { error } = await supabase.from('user_profiles').upsert({
        id: user.id,
        name: updatedProfile.name,
        bio: updatedProfile.bio,
        role: updatedProfile.role,
        skills: updatedProfile.skills.split(',').map((value) => value.trim()).filter(Boolean),
        availability: updatedProfile.availability,
        experience: updatedProfile.experience,
        interests: updatedProfile.interests.split(',').map((value) => value.trim()).filter(Boolean),
        portfolio_url: updatedProfile.link,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'id' })
      if (error) throw error
      setProfile(updatedProfile)
      setProfileLoadState('ready')
      setProfileFormOpen(false)
      setNotice(profileLoadState === 'required' ? 'Profile saved. Welcome to Huddle!' : 'Your profile was saved.')
    } catch (error) {
      setNotice(`Could not save your profile: ${error.message}`)
    } finally {
      setProfileSaving(false)
    }
  }

  async function saveEventStatus(status) {
    setEventStatusSaving(true)
    try {
      const { error } = await supabase.from('event_memberships').upsert({
        user_id: user.id,
        event_slug: activeEvent.id,
        status,
      }, { onConflict: 'user_id,event_slug' })
      if (error) throw error
      setEventStatuses((current) => ({ ...current, [activeEvent.id]: status }))
      setNotice('Your event status was saved.')
    } catch (error) {
      setNotice(`Could not save your event status: ${error.message}`)
    } finally {
      setEventStatusSaving(false)
    }
  }

  async function signOut() {
    const error = await onSignOut()
    if (error) setNotice(error.message)
  }

  if (profileLoadState === 'loading') {
    return <main className="profile-setup-loading"><span className="profile-setup-mark">h</span><p>Getting your Huddle ready…</p></main>
  }

  if (profileLoadState !== 'ready') {
    return (
      <main className="profile-setup-shell">
        <header className="profile-setup-header"><a className="profile-setup-brand" href="#home"><img src="/penguin-icon.png" alt="" /><span>hud<b>dle</b></span></a><button className="profile-setup-signout" type="button" onClick={signOut}>Sign out</button></header>
        <section className="profile-setup-card" aria-labelledby="profile-setup-title">
          <div className="profile-setup-kicker">ONE QUICK INTRO</div>
          <h1 id="profile-setup-title">Let’s set up your profile.</h1>
          <p className="profile-setup-intro">A little about you helps the right teammates find you. You can update this anytime.</p>
          <form className="workspace-form profile-setup-form" onSubmit={submitProfile}>
            <label>Your name<input name="name" required maxLength="60" autoComplete="name" defaultValue={profile.name} placeholder="e.g. Alex Morgan" /></label>
            <div className="form-two-col"><label>Your role<input name="role" required maxLength="60" defaultValue={profile.role} placeholder="e.g. Product designer" /></label><label>Availability<input name="availability" required maxLength="60" defaultValue={profile.availability} placeholder="e.g. Weekends" /></label></div>
            <label>Skills<input name="skills" required maxLength="240" defaultValue={profile.skills} placeholder="Figma, React, research" /><small>Separate skills with commas.</small></label>
            <label>Short bio <span className="optional-label">Optional</span><textarea name="bio" maxLength="180" rows="3" defaultValue={profile.bio} placeholder="What do you enjoy making with a team?" /></label>
            <div className="form-two-col"><label>Interests <span className="optional-label">Optional</span><input name="interests" maxLength="160" defaultValue={profile.interests} placeholder="Games, community tools" /></label><label>Experience <span className="optional-label">Optional</span><input name="experience" maxLength="60" defaultValue={profile.experience} placeholder="New, intermediate…" /></label></div>
            <label>Portfolio link <span className="optional-label">Optional</span><input name="link" type="url" maxLength="240" placeholder="https://" defaultValue={profile.link} /></label>
            {notice && <p className="profile-setup-error" role="alert">{notice}</p>}
            <button className="primary-button profile-setup-submit" type="submit" disabled={profileSaving}>{profileSaving ? 'Saving your profile…' : 'Save profile and continue'}<span aria-hidden="true">→</span></button>
          </form>
          <p className="profile-setup-privacy">Your profile is visible to Huddle members in shared events.</p>
        </section>
      </main>
    )
  }

  return (
    <div className="workspace-shell grid min-h-screen grid-cols-[76px_minmax(0,1fr)] bg-huddle-bg font-sans text-huddle-ink">
      <aside className="workspace-sidebar sticky top-0 flex h-screen flex-col items-center gap-2.5 border-r border-huddle-line bg-huddle-rail py-3">
        <button className={`workspace-brand ${activePage === 'event' && activeTab === 'projects' ? 'active' : ''}`} type="button" aria-label="Open projects" title="Projects" onClick={() => { setActivePage('event'); setActiveTab('projects'); resetFilters() }}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" /><path d="M3.8 10h16.4" /></svg>
          <span>Projects</span>
        </button>
        <button className={`workspace-brand discover-brand ${activePage === 'discover' ? 'active' : ''}`} type="button" aria-label="Open Discover" title="Discover" onClick={() => { setActivePage('discover'); resetFilters() }}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1 5.1-2.1Z" /></svg>
          <span>Discover</span>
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
          <button className="signout-button" type="button" aria-label="Sign out" title="Sign out" onClick={signOut}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 17l5-5-5-5M15 12H3" /><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" /></svg></button>
        </div>
      </aside>

      <main className="workspace-main flex min-w-0 flex-col">
        <header className="workspace-topbar flex min-h-[60px] items-center border-b border-huddle-line bg-huddle-surface">
          <strong className="topbar-event-name">{activePage === 'discover' ? 'Discover' : activeEvent.title}</strong>
          <nav className="workspace-tabs" aria-label="Huddle navigation">
            <button type="button" className={activePage === 'event' && activeTab === 'projects' ? 'active' : ''} onClick={() => { setActivePage('event'); setActiveTab('projects'); resetFilters() }} aria-current={activePage === 'event' && activeTab === 'projects' ? 'page' : undefined}>Projects</button>
            <button type="button" className={activePage === 'event' && activeTab === 'people' ? 'active' : ''} onClick={() => { setActivePage('event'); setActiveTab('people'); resetFilters() }} aria-current={activePage === 'event' && activeTab === 'people' ? 'page' : undefined}>People</button>
          </nav>
          <div className="mobile-brand"><img src="/penguin-icon.png" alt="" /><span>hud<b>dle</b></span></div>
          <div className="preview-label"><span className="preview-dot" /> Projects saved <span className="preview-divider">·</span> Supabase</div>
          <button className="mobile-profile-button" type="button" onClick={() => setProfileFormOpen(true)} aria-label="Edit profile"><img className="member-avatar penguin-avatar" src="/penguin-icon.png" alt="" /></button>
          <label className="mobile-event-picker"><span className="sr-only">Choose an event</span><select value={activeEvent.id} onChange={(event) => changeEvent(event.target.value)}>{events.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label>
          <button className="mobile-join-button" type="button" onClick={() => setJoinFormOpen(true)}>Join event</button>
          {activePage === 'event' && <button className="primary-button new-project-button" type="button" onClick={() => setProjectFormOpen(true)}>+ New project</button>}
        </header>

        <div className="workspace-content">
          {activePage === 'discover' ? <DiscoverPage events={events} activeEventId={activeEvent.id} onViewEvent={changeEvent} onJoinWithCode={() => setJoinFormOpen(true)} onOpenProject={(eventId, project) => { setActiveEventId(eventId); setSelectedProject(project) }} /> : <>
          {activeEvent.announcement && !dismissedAnnouncements.includes(activeEvent.id) && <div className="event-announcement"><span aria-hidden="true">📣</span><p><strong>Organizer update</strong> {activeEvent.announcement}</p><button type="button" aria-label="Dismiss announcement" onClick={() => setDismissedAnnouncements((current) => [...current, activeEvent.id])}>×</button></div>}
          <section className={`event-banner relative overflow-hidden rounded-2xl text-white banner-${activeEvent.id}`} aria-labelledby="active-event-title">
            <div className="banner-art" aria-hidden="true">
              <Penguin size={92} feet={false} title="" className="banner-penguin banner-penguin-one" />
              <Penguin size={150} feet={false} title="" className="banner-penguin banner-penguin-two" />
              <Penguin size={108} feet={false} title="" className="banner-penguin banner-penguin-three" />
            </div>
            <button className="copy-code-button" type="button" onClick={copyInviteCode} aria-label={`Copy invite code ${activeEvent.inviteCode}`}>
              <span aria-hidden="true">{inviteCodeCopied ? '✓' : '▢'}</span>{inviteCodeCopied ? 'Copied' : activeEvent.inviteCode}
            </button>
            <div className="event-banner-main">
              <div className="event-emblem" aria-hidden="true">{activeEvent.bannerIcon}</div>
              <div className="event-context-copy">
                <p className="host-name">{activeEvent.host}</p>
                <h1 id="active-event-title">{activeEvent.title}</h1>
                <p className="event-description">{activeEvent.description}</p>
                <div className="event-badges">
                  <span><small>Deadline</small><strong>{activeEvent.deadline}</strong></span>
                  <span><small>Huddle size</small><strong>{activeEvent.teamRange.replace(' people', '')}</strong><em>people per team</em></span>
                  <span><small>Penguins</small><strong>{activeEvent.memberCount}</strong><em>in this event</em></span>
                  <span><small>Huddles</small><strong>{activeEvent.teams}</strong><em>formed so far</em></span>
                </div>
              </div>
            </div>
          </section>
          <section className="event-status-strip flex items-center justify-between rounded-xl bg-huddle-select" aria-label={`Your status in ${activeEvent.title}`}>
            <div className="status-explainer"><strong>Your status in this event</strong><span>Choose how you want to take part. Only people in {activeEvent.title} can see this.</span></div>
            <div className="status-control"><label className="sr-only" htmlFor="event-status">Your event status</label><select id="event-status" value={userStatus} disabled={eventStatusSaving} onChange={(event) => saveEventStatus(event.target.value)}>{statusOptions.map((status) => <option key={status}>{status}</option>)}<option>On a team</option></select></div>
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
          <footer className="preview-footnote">Your projects, profile, event status, and requests are saved to Supabase. Event listings and sample participants are demonstration content.</footer>
          </>}
        </div>
      </main>

      {notice && <div className="workspace-toast" role="status"><span>{notice}</span><button type="button" aria-label="Dismiss message" onClick={() => setNotice('')}>×</button></div>}

      {selectedProject && <Dialog title={selectedProject.name} description={selectedProject.summary} onClose={() => setSelectedProject(null)} className="project-dialog detail-dialog" titleHidden>
        <div className={`detail-art project-art ${selectedProject.tone}`}><span aria-hidden="true">{selectedProject.stamp}</span><span className={`detail-open-pill ${projectAvailability(selectedProject) ? 'is-open' : 'is-full'}`}>{projectAvailability(selectedProject) ? 'Recruiting' : 'Full'}</span></div>
        <div className="detail-content">
          <p className="detail-eyebrow">Project in {activeEvent.title}</p>
          <h2 className="detail-title">{selectedProject.name}</h2>
          <p className="detail-summary">{selectedProject.summary}</p>
          <div className="detail-fact-grid">
            <div><span>Started by</span><strong>{selectedProject.owner}</strong></div>
            <div><span>Deadline</span><strong>{selectedProject.deadline}</strong></div>
            <div><span>Team</span><strong>{selectedProject.members} / {selectedProject.teamSize}</strong></div>
          </div>
          <div className="dialog-section"><h3>Roles needed</h3>{projectAvailability(selectedProject) ? <ul className="dialog-role-list">{selectedProject.roles.filter((role) => role.spots > 0).map((role) => <li key={role.name}><span>{role.name}</span><strong>{role.spots} open</strong></li>)}</ul> : <p>This team has filled its roles. You can still join the waitlist.</p>}</div>
          <div className="dialog-section"><h3>Skills</h3><div className="skill-list">{selectedProject.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>
          <button className="primary-button dialog-primary" type="button" onClick={() => sendRequest(selectedProject)} disabled={sentRequests.includes(String(selectedProject.id)) || requestSavingId === String(selectedProject.id)}>{requestSavingId === String(selectedProject.id) ? 'Saving request…' : sentRequests.includes(String(selectedProject.id)) ? '✓ Request saved' : projectAvailability(selectedProject) ? 'Ask to join the huddle' : 'Join waitlist'}</button>
          <p className="dialog-note">Your request is saved to your Huddle account.</p>
        </div>
      </Dialog>}

      {selectedPerson && <Dialog title={selectedPerson.name} description={`${selectedPerson.role} · ${selectedPerson.availability}`} onClose={() => setSelectedPerson(null)} className="person-dialog detail-dialog" titleHidden>
        <div className="person-detail-banner"><button className="detail-close" type="button" onClick={() => setSelectedPerson(null)} aria-label="Close dialog">×</button></div>
        <div className="detail-content person-detail-content">
          <div className={`person-detail-avatar ${selectedPerson.tone}`}><Penguin size={58} feet={false} title="" /></div>
          <div className="person-detail-heading">
            <div><h2 className="detail-title">{selectedPerson.name}</h2><p className="detail-role">{selectedPerson.role}</p></div>
            <span className={`person-status ${selectedPerson.status === 'On a team' ? 'on-team' : selectedPerson.status === 'Just browsing' ? 'browsing' : 'seeking'}`}><i />{selectedPerson.status}</span>
          </div>
          <p className="detail-summary">{selectedPerson.bio || 'Here to meet good people and make something together.'}</p>
          <div className="detail-fact-grid person-facts"><div><span>Availability</span><strong>{selectedPerson.availability}</strong></div>{selectedPerson.experience && <div><span>Experience</span><strong>{selectedPerson.experience}</strong></div>}</div>
          <div className="dialog-section"><h3>Skills</h3><div className="skill-list">{selectedPerson.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>
          {selectedPerson.status === 'Looking for a team' ? <button className="primary-button dialog-primary" type="button" onClick={() => invitePerson(selectedPerson)} disabled={sentInvites.includes(String(selectedPerson.id)) || requestSavingId === `invite-${selectedPerson.id}`}>{requestSavingId === `invite-${selectedPerson.id}` ? 'Saving invite…' : sentInvites.includes(String(selectedPerson.id)) ? '✓ Invite saved' : 'Invite to a project'}</button> : <p className="dialog-note">This participant isn’t currently looking for a team.</p>}
        </div>
      </Dialog>}

      {projectFormOpen && <Dialog title="Create a project" description="Share what you’re making and who you still need." onClose={() => setProjectFormOpen(false)}>
        <form className="workspace-form" onSubmit={submitProject}>
          <label>Project name<input name="projectName" required maxLength={60} placeholder="e.g. Moonlight Motel" /></label>
          <label>Short description<textarea name="description" required maxLength={180} rows="3" placeholder="What are you making?" /></label>
          <div className="form-two-col"><label>Deadline<input name="deadline" required placeholder="e.g. Dec 5" /></label><label>Team size<input name="teamSize" type="number" min="2" max="12" defaultValue="4" required /></label></div>
          <label>Roles needed<input name="roles" required placeholder="3D artist, sound designer" /><small>Separate roles with commas. Each role starts with one open spot.</small></label>
          <label>Skills<input name="skills" placeholder="Unity, Blender, FMOD" /><small>Optional; separate skills with commas.</small></label>
          <button className="primary-button dialog-primary" type="submit" disabled={projectSaving}>{projectSaving ? 'Saving project…' : 'Create project'}</button>
        </form>
      </Dialog>}

      {joinFormOpen && <Dialog title="Join an event" description="Enter the invite code shared by the organizer." onClose={() => { setJoinFormOpen(false); setJoinError('') }}>
        <form className="workspace-form" onSubmit={submitJoinEvent}>
          <label>Event invite code<input name="inviteCode" autoFocus autoComplete="off" placeholder="e.g. CPP26" required onChange={() => setJoinError('')} /></label>
          {joinError && <p className="form-error" role="alert">{joinError}</p>}
          <button className="primary-button dialog-primary" type="submit" disabled={joinSaving}>{joinSaving ? 'Joining…' : 'Join event'}</button>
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
          <button className="primary-button dialog-primary" type="submit" disabled={profileSaving}>{profileSaving ? 'Saving profile…' : 'Save profile'}</button>
        </form>
      </Dialog>}
    </div>
  )
}
