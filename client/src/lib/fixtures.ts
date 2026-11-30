// shortcut: the listings come straight from the seed file until the API exists (Phase 3: api('/internships')).
import { internships as seed } from '../../../server/src/db/seed'
import type { Internship } from '../../../shared/types'

export type Role = Internship
export const roles: Role[] = seed.filter((r) => r.isActive)

export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`
export const where = (r: Role) =>
  r.mode === 'remote' ? 'Remote' : `${r.location} · ${r.mode === 'hybrid' ? 'Hybrid' : 'On-site'}`
export const months = (r: Role) => `${Math.round(r.durationWeeks / 4)} months`

export function checked(r: Role, now = new Date()) {
  if (!r.lastVerifiedAt) return 'Pending check'
  const days = Math.round((now.getTime() - new Date(r.lastVerifiedAt).getTime()) / 86_400_000)
  return days <= 0 ? 'Today' : days === 1 ? 'Yesterday' : `${days} days ago`
}
