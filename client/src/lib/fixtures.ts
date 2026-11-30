// shortcut: display mock data until the API exists. The real listings live in server/src/db/seed.ts.
// Swap this for api('/internships') plus the matcher's fit output in Phase 3.
export const internships = [
  {
    title: 'Web Development Intern',
    company: 'Northstar Labs',
    location: 'Remote',
    stipend: '₹12,000 / month',
    fit: '✓ Good fit',
    reason: 'You cover 2 of 3 essential skills',
    checked: '2 days ago',
  },
  {
    title: 'Data Analysis Intern',
    company: 'Fieldnote Analytics',
    location: 'Bengaluru · Hybrid',
    stipend: '₹15,000 / month',
    fit: '◐ Possible with learning',
    reason: 'Learn basic statistics to strengthen your fit',
    checked: '2 days ago',
  },
  {
    title: 'Backend Development Intern',
    company: 'Orbit Systems',
    location: 'Remote',
    stipend: '₹10,000 / month',
    fit: '↑ Stretch',
    reason: 'You cover 1 of 3 essential skills',
    checked: '4 days ago',
  },
]
