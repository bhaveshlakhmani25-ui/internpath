import { describe, expect, it } from 'vitest'
import { detectSkills, matchRole, normalise } from './match'

const role = {
  skills: [
    { skill: 'HTML & CSS', required: true, weight: 1 },
    { skill: 'Git', required: true, weight: 1 },
    { skill: 'JavaScript', required: true, weight: 1 },
    { skill: 'React', required: false, weight: 0.5 },
  ],
}

describe('normalise (PoC F9–F11)', () => {
  it('ignores case and spaces, and knows aliases', () => {
    expect(normalise('Python')).toBe('Python')
    expect(normalise(' html')).toBe('HTML & CSS')
    expect(normalise('JS')).toBe('JavaScript')
  })
})

describe('detectSkills', () => {
  it('finds skills named in a description', () => {
    expect(detectSkills('Built with HTML, CSS and JS, deployed from GitHub').sort()).toEqual(
      ['Git', 'HTML & CSS', 'JavaScript'].sort(),
    )
  })
  it('does not match inside other words', () => {
    expect(detectSkills('a gitlab-free javascripty thing')).toEqual([])
  })
})

describe('matchRole', () => {
  it('2 of 3 essentials is a good fit and names the project', () => {
    const m = matchRole(role, [{ title: 'Club site', skills: ['html', 'Git'] }])
    expect(m.fit).toBe('good')
    expect(m.matched).toBe(2)
    expect(m.rows[0].has).toBe('Club site')
    expect(m.missing).toEqual(['JavaScript'])
  })
  it('1 of 3 is possible with learning, 0 is not yet', () => {
    expect(matchRole(role, [{ title: 'A', skills: ['git'] }]).fit).toBe('learning')
    expect(matchRole(role, []).fit).toBe('notyet')
  })
  it('learnable skills never change the fit', () => {
    expect(matchRole(role, [{ title: 'A', skills: ['React'] }]).fit).toBe('notyet')
  })
})
