// shortcut: sample display data until the API exists. The real listings live in server/src/db/seed.ts.
// Swap this for api('/internships') plus the matcher's fit output in Phase 3.
import type { FitLabel } from '../../../shared/types'

export type Fit = 'good' | 'learning' | 'notyet'
export const fitLabel: Record<Fit, FitLabel> = {
  good: 'Good fit',
  learning: 'Possible with learning',
  notyet: 'Not yet',
}

export const student = {
  name: 'Priya Sharma',
  initials: 'PS',
  course: 'B.Tech Computer Science',
  year: 2,
  id: 'JU25CSE0417',
  skills: ['Python', 'HTML & CSS', 'Excel', 'Git', 'Data cleaning'],
  projects: [
    { title: 'Expense tracker', skills: ['Python', 'Excel', 'Data cleaning'] },
    { title: 'College club website', skills: ['HTML & CSS', 'Git'] },
  ],
}

export const internships = [
  {
    title: 'Web Development Intern',
    company: 'Northstar Labs',
    location: 'Remote',
    stipend: 12000,
    duration: '3 months',
    fit: 'good' as Fit,
    reason: 'You show 2 of 3 essential skills',
    checked: '2 days ago',
    verified: true,
  },
  {
    title: 'Data Analysis Intern',
    company: 'Fieldnote Analytics',
    location: 'Bengaluru · Hybrid',
    stipend: 15000,
    duration: '3 months',
    fit: 'learning' as Fit,
    reason: 'Learn basic statistics to close the gap',
    checked: '2 days ago',
    verified: true,
  },
  {
    title: 'Backend Development Intern',
    company: 'Orbit Systems',
    location: 'Remote',
    stipend: 10000,
    duration: '3 months',
    fit: 'notyet' as Fit,
    reason: 'You show 1 of 3 essential skills',
    checked: '4 days ago',
    verified: true,
  },
]

export type Internship = (typeof internships)[number]

export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`
