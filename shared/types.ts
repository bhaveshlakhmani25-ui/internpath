// Row shapes shared by client and server (PLAN.md Phase 2). Zod schemas will sit beside these once the API exists.

export type Mode = 'remote' | 'onsite' | 'hybrid'
export type Level = 'beginner' | 'intermediate' | 'advanced'
export type FitLabel = 'Good fit' | 'Possible with learning' | 'Not yet'

export interface Skill {
  id: number
  name: string
  category: string
}

export interface InternshipSkill {
  skill: string // Skill.name, resolved to an id when seeding
  required: boolean
  weight: number
}

export interface Internship {
  id: number
  title: string
  company: string
  location: string
  mode: Mode
  durationWeeks: number
  stipend: number // INR per month, 0 = unpaid
  level: Level
  description: string
  applyUrl: string
  lastVerifiedAt: string | null // ISO date, null = never verified
  isActive: boolean
  skills: InternshipSkill[]
}
