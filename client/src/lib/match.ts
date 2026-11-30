// The skill matcher from the PoC: normalise input (trim, ignore case, known aliases), then compare sets.
import type { FitLabel, Internship } from '../../../shared/types'

export type Fit = 'good' | 'learning' | 'notyet'
export const fitLabel: Record<Fit, FitLabel> = {
  good: 'Good fit',
  learning: 'Possible with learning',
  notyet: 'Not yet',
}

// alias → canonical skill name (canonical names are the seed's skills table)
const aliases: Record<string, string> = {
  js: 'JavaScript',
  javascript: 'JavaScript',
  html: 'HTML & CSS',
  css: 'HTML & CSS',
  'html/css': 'HTML & CSS',
  'html & css': 'HTML & CSS',
  'html and css': 'HTML & CSS',
  git: 'Git',
  github: 'Git',
  'git basics': 'Git',
  py: 'Python',
  python: 'Python',
  excel: 'Excel',
  spreadsheets: 'Excel',
  'data cleaning': 'Data cleaning',
  stats: 'Statistics',
  statistics: 'Statistics',
  sql: 'SQL',
  mysql: 'SQL',
  node: 'Node.js',
  'node.js': 'Node.js',
  nodejs: 'Node.js',
  figma: 'Figma',
  communication: 'Communication',
  react: 'React',
  'react components': 'React',
  testing: 'Testing',
  'writing test cases': 'Testing',
}

export function normalise(skill: string): string {
  const key = skill.trim().toLowerCase().replace(/\s+/g, ' ')
  return aliases[key] ?? skill.trim()
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Skills a project description mentions, as canonical names. */
export function detectSkills(text: string): string[] {
  const found = new Set<string>()
  for (const [alias, canonical] of Object.entries(aliases)) {
    if (new RegExp(`(^|[^a-z0-9])${escape(alias)}($|[^a-z0-9])`, 'i').test(text)) found.add(canonical)
  }
  return [...found]
}

export interface MatchRow {
  skill: string
  essential: boolean
  has: string | null // the project that shows it
}

export interface Match {
  fit: Fit
  reason: string
  essentials: number
  matched: number
  rows: MatchRow[]
  missing: string[]
}

export function matchRole(role: Pick<Internship, 'skills'>, projects: { title: string; skills: string[] }[]): Match {
  const shownBy = new Map<string, string>()
  for (const p of projects) for (const s of p.skills) if (!shownBy.has(normalise(s))) shownBy.set(normalise(s), p.title)
  const rows = role.skills.map((s) => ({
    skill: s.skill,
    essential: s.required,
    has: shownBy.get(normalise(s.skill)) ?? null,
  }))
  const ess = rows.filter((r) => r.essential)
  const matched = ess.filter((r) => r.has).length
  const missing = ess.filter((r) => !r.has).map((r) => r.skill)
  const ratio = ess.length ? matched / ess.length : 1
  const fit: Fit = ratio >= 2 / 3 ? 'good' : ratio >= 1 / 3 ? 'learning' : 'notyet'
  const reason =
    fit === 'learning' && missing.length === 1
      ? `Learn ${missing[0]} to close the gap`
      : `You show ${matched} of ${ess.length} essential skills`
  return { fit, reason, essentials: ess.length, matched, rows, missing }
}
