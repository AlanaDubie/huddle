export function initialsFor(name = '') {
  return name.split(/[\s@._-]+/).filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join('') || 'H'
}

export function projectAvailability(project) {
  return project.roles.reduce((total, role) => total + role.spots, 0)
}
