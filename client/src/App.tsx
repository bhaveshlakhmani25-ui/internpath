import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { checked, months, rupees, roles, where, type Role } from './lib/fixtures'
import { detectSkills, fitLabel, matchRole, normalise, type Fit } from './lib/match'
import { fileSize, openFile, StoreProvider, useStore, type Attachment } from './lib/store'

type Screen =
  | 'home'
  | 'projects'
  | 'search'
  | 'detail'
  | 'checklist'
  | 'tracker'
  | 'saved'
  | 'notifications'
  | 'profile'
  | 'settings'
  | 'admin'
type Go = (screen: Screen, roleId?: number) => void
interface ScreenProps {
  go: Go
  roleId: number
}

const iconPaths = {
  home: (
    <>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V21h14V9.5M9 21v-7h6v7" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 5 5" />
    </>
  ),
  folder: <path d="M3 6h7l2 2h9v11H3z" />,
  file: (
    <>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v5h5M9 13h6M9 17h6" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c.8-4.2 3.5-6 8-6s7.2 1.8 8 6" />
    </>
  ),
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  back: <path d="m15 5-7 7 7 7" />,
  chevron: <path d="m9 5 7 7-7 7" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  check: <path d="m5 12 4.5 4.5L19 7" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  ring: <circle cx="12" cy="12" r="7" />,
  bell: (
    <>
      <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M10 21h4" />
    </>
  ),
  bookmark: <path d="M6 3h12v18l-6-4-6 4z" />,
  more: (
    <>
      <circle cx="5" cy="12" r="1.3" />
      <circle cx="12" cy="12" r="1.3" />
      <circle cx="19" cy="12" r="1.3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  doc: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 8h6M9 12h6M9 16h3" />
    </>
  ),
  upload: <path d="M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4" />,
  clip: <path d="m20 11-8.5 8.5a5 5 0 0 1-7-7L13 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L14 7" />,
  link: (
    <>
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
      <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
    </>
  ),
  trash: <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />,
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7" />
    </>
  ),
  grid: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1" />
      <rect x="13" y="4" width="7" height="7" rx="1" />
      <rect x="4" y="13" width="7" height="7" rx="1" />
      <rect x="13" y="13" width="7" height="7" rx="1" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.6-3.6 2.8-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c2 .7 3.2 2.4 3.5 5.2" />
    </>
  ),
  chart: <path d="M4 20V10m6 10V4m6 16v-7m4 7H3" />,
} as const
type IconName = keyof typeof iconPaths

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  )
}

function Brand() {
  return (
    <span className="brand">
      <span className="brand-mark" aria-hidden="true">
        IP
      </span>
      InternPath
    </span>
  )
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('') || 'IP'

// A stable card number derived from the student's name.
function cardNumber(name: string) {
  let h = 0
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return `IP${String(h % 1_000_000).padStart(6, '0')}`
}

// Deterministic barcode bars from a string, so each ID card carries its own code.
function Barcode({ value }: { value: string }) {
  const bars: number[] = []
  for (const ch of value) {
    const c = ch.charCodeAt(0)
    bars.push(1 + (c % 3), 1 + ((c >> 2) % 2), 1 + ((c >> 3) % 3), 1 + ((c >> 1) % 2))
  }
  let x = 0
  const rects = bars.map((w, i) => {
    const r = i % 2 === 0 ? <rect key={i} x={x} width={w} height="28" /> : null
    x += w
    return r
  })
  return (
    <svg className="barcode" viewBox={`0 0 ${x} 28`} preserveAspectRatio="none" aria-hidden="true">
      {rects}
    </svg>
  )
}

const nav: [Screen, string, IconName][] = [
  ['home', 'Home', 'home'],
  ['search', 'Search', 'search'],
  ['projects', 'Projects', 'folder'],
  ['tracker', 'Applications', 'file'],
  ['profile', 'Profile', 'user'],
]
// Screens that aren't in the nav light up the tab they belong to.
const section: Partial<Record<Screen, Screen>> = {
  detail: 'search',
  saved: 'search',
  checklist: 'tracker',
  notifications: 'home',
  settings: 'profile',
}

function Shell({ screen, go, children }: { screen: Screen; go: Go; children: ReactNode }) {
  const { profile } = useStore()
  const active = section[screen] ?? screen
  const links = nav.map(([target, label, icon]) => (
    <button
      key={target}
      className="nav-item"
      aria-current={active === target ? 'page' : undefined}
      onClick={() => go(target)}
    >
      <Icon name={icon} size={21} />
      <span>{label}</span>
    </button>
  ))
  return (
    <div className="app">
      <aside className="rail">
        <Brand />
        <nav aria-label="Primary">{links}</nav>
        {profile && (
          <div className="rail-id">
            <span className="avatar">{initials(profile.name)}</span>
            <span>
              <strong>{profile.name}</strong>
              <small>Year {profile.year}</small>
            </span>
          </div>
        )}
      </aside>
      <div className="screen">
        {children}
        <nav className="tabbar" aria-label="Primary">
          {links}
        </nav>
      </div>
    </div>
  )
}

function Band({
  title,
  back,
  action,
  children,
}: {
  title?: string
  back?: () => void
  action?: ReactNode
  children?: ReactNode
}) {
  return (
    <header className={`band ${children ? 'band-tall' : ''}`}>
      <div className="band-row">
        {back ? (
          <button className="icon-btn on-band" onClick={back} aria-label="Go back">
            <Icon name="back" size={22} />
          </button>
        ) : (
          <span className="band-brand">
            <Brand />
          </span>
        )}
        {title && <h1 className="band-title">{title}</h1>}
        <div className="band-actions">{action}</div>
      </div>
      {children}
    </header>
  )
}

function Steps({ current, label }: { current: number; label: string }) {
  return (
    <div className="steps" role="img" aria-label={`Step ${current} of 5: ${label}`}>
      <div className="steps-bar">
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className={n <= current ? 'done' : ''} />
        ))}
      </div>
      <span>
        Step {current} of 5 · {label}
      </span>
    </div>
  )
}

function SetupCard() {
  const { setProfile } = useStore()
  const [error, setError] = useState('')
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const name = String(f.get('name') ?? '').trim()
    const course = String(f.get('course') ?? '').trim()
    if (!name || !course) return setError('Add your name and course to make your card.')
    setProfile({ name, course, year: Number(f.get('year')) || 1 })
  }
  return (
    <section className="id-card setup" aria-labelledby="setup-h">
      <div className="id-stripe" />
      <form className="form setup-form" onSubmit={submit} noValidate>
        <h2 id="setup-h">Make your InternPath card</h2>
        <p>Your card holds the skills your projects show. Roles are matched against it. It stays on this device.</p>
        <label>
          Your name
          <input name="name" autoComplete="name" required />
        </label>
        <div className="form-row">
          <label>
            Course
            <input name="course" placeholder="e.g. B.Tech Computer Science" required />
          </label>
          <label className="year">
            Year
            <select name="year" defaultValue="2">
              {[1, 2, 3, 4].map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
          </label>
        </div>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <button className="btn btn-primary wide">
          Make my card <Icon name="arrow" size={18} />
        </button>
      </form>
    </section>
  )
}

function StudentId({ go }: { go: Go }) {
  const { profile, projects, skills } = useStore()
  if (!profile) return <SetupCard />
  const no = cardNumber(profile.name)
  return (
    <section className="id-card" aria-label="Your student card">
      <div className="id-stripe" />
      <div className="id-body">
        <div className="id-photo" aria-hidden="true">
          {initials(profile.name)}
        </div>
        <dl className="id-fields">
          <div>
            <dt>Student</dt>
            <dd className="id-name">{profile.name}</dd>
          </div>
          <div>
            <dt>Course</dt>
            <dd>
              {profile.course} · Year {profile.year}
            </dd>
          </div>
          <div>
            <dt>Evidence</dt>
            <dd>
              {projects.length} {projects.length === 1 ? 'project' : 'projects'} · {skills.length}{' '}
              {skills.length === 1 ? 'skill' : 'skills'}
            </dd>
          </div>
        </dl>
      </div>
      {skills.length ? (
        <ul className="tags" aria-label="Skills on your card">
          {skills.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      ) : (
        <p className="id-empty">No skills yet. Add a project and we’ll find the skills it shows.</p>
      )}
      <div className="id-foot">
        <Barcode value={no} />
        <span className="id-no">{no}</span>
        <button className="link-btn" onClick={() => go('projects')}>
          Add a project <Icon name="arrow" size={16} />
        </button>
      </div>
    </section>
  )
}

const fitIcon: Record<Fit, IconName> = { good: 'check', learning: 'ring', notyet: 'x' }
const fitOrder: Record<Fit, number> = { good: 0, learning: 1, notyet: 2 }

function useMatches() {
  const { projects } = useStore()
  return roles
    .map((role) => ({ role, m: matchRole(role, projects) }))
    .sort((a, b) => fitOrder[a.m.fit] - fitOrder[b.m.fit] || b.m.matched - a.m.matched)
}

function RoleCard({ role, onOpen, extra }: { role: Role; onOpen: () => void; extra?: ReactNode }) {
  const { projects } = useStore()
  const m = matchRole(role, projects)
  return (
    <article className="role-card">
      <div className={`lanyard fit-${m.fit}`}>
        <Icon name={fitIcon[m.fit]} size={16} />
        <strong>{fitLabel[m.fit]}</strong>
        <span>{m.reason}</span>
      </div>
      <div className="role-body">
        <span className="logo" aria-hidden="true">
          {role.company[0]}
        </span>
        <div>
          <h3>{role.title}</h3>
          <p className="company">
            {role.company}
            {role.lastVerifiedAt && (
              <span className="verified">
                <Icon name="shield" size={15} /> Verified
              </span>
            )}
          </p>
        </div>
      </div>
      <dl className="fields">
        <div>
          <dt>Stipend</dt>
          <dd>{rupees(role.stipend)}/mo</dd>
        </div>
        <div>
          <dt>Where</dt>
          <dd>{where(role)}</dd>
        </div>
        <div>
          <dt>Checked</dt>
          <dd>{checked(role)}</dd>
        </div>
      </dl>
      <div className="role-foot">
        <span className="open-tag">
          {role.level === 'beginner' ? 'Open to first-time applicants' : 'Some experience helps'}
        </span>
        <button className="btn btn-ghost" onClick={onOpen} aria-label={`View ${role.title} at ${role.company}`}>
          View role <Icon name="arrow" size={16} />
        </button>
      </div>
      {extra}
    </article>
  )
}

function Home({ go }: ScreenProps) {
  const { profile, projects } = useStore()
  const matches = useMatches()
  const chips = ['Beginner-friendly', 'Remote', 'Paid', 'Web', 'Data']
  return (
    <Shell screen="home" go={go}>
      <Band
        action={
          <>
            <button
              className="icon-btn on-band dot"
              onClick={() => go('notifications')}
              aria-label="Notifications, 2 unread"
            >
              <Icon name="bell" />
            </button>
            {profile && (
              <button className="avatar on-band-avatar" onClick={() => go('profile')} aria-label="Open profile">
                {initials(profile.name)}
              </button>
            )}
          </>
        }
      >
        <div className="hello">
          <h1>{profile ? `Hi, ${profile.name.split(' ')[0]}` : 'Welcome to InternPath'}</h1>
          <p>Let’s find an internship that meets you where you are.</p>
          <button className="search-field" onClick={() => go('search')}>
            <Icon name="search" /> Search roles, skills or companies
          </button>
        </div>
      </Band>
      <main className="content overlap">
        <StudentId go={go} />
        <section className="block">
          <div className="block-head">
            <div>
              <h2>Roles your card opens</h2>
              <p>
                {projects.length ? 'Matched to the skills on your card' : 'Add a project to see which roles fit'} ·
                sample listings
              </p>
            </div>
            <button className="link-btn" onClick={() => go('search')}>
              See all {roles.length}
            </button>
          </div>
          <div className="chips chips-scroll" role="group" aria-label="Filter roles">
            {chips.map((chip, i) => (
              <button className="chip" aria-pressed={i === 0} key={chip} onClick={() => go('search')}>
                {chip}
              </button>
            ))}
          </div>
          <div className="role-list">
            {matches.slice(0, 2).map(({ role }) => (
              <RoleCard key={role.id} role={role} onOpen={() => go('detail', role.id)} />
            ))}
          </div>
        </section>
      </main>
    </Shell>
  )
}

const knownSkills = [
  'Python',
  'HTML & CSS',
  'JavaScript',
  'Git',
  'Excel',
  'Data cleaning',
  'SQL',
  'Statistics',
  'Node.js',
  'React',
  'Figma',
  'Communication',
]

function FileChip({ file, onRemove }: { file: Attachment | File; onRemove?: () => void }) {
  const [error, setError] = useState('')
  const stored = 'id' in file
  return (
    <span className="file-chip">
      <Icon name="clip" size={15} />
      {stored ? (
        <button
          type="button"
          className="file-name"
          onClick={() => openFile(file).catch((e: Error) => setError(e.message))}
        >
          {file.name}
        </button>
      ) : (
        <span className="file-name">{file.name}</span>
      )}
      <small>{fileSize(file.size)}</small>
      {onRemove && (
        <button type="button" className="chip-x" onClick={onRemove} aria-label={`Remove ${file.name}`}>
          <Icon name="x" size={14} />
        </button>
      )}
      {error && (
        <span className="error" role="alert">
          {error}
        </span>
      )}
    </span>
  )
}

function ProjectForm() {
  const { addProject } = useStore()
  const formRef = useRef<HTMLFormElement>(null)
  const [description, setDescription] = useState('')
  const [picked, setPicked] = useState<string[]>([])
  const [unpicked, setUnpicked] = useState<string[]>([])
  const [custom, setCustom] = useState('')
  const [files, setFiles] = useState<File[]>([])
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null)
  const [busy, setBusy] = useState(false)
  const fileInput = useId()

  // Skills found in the description are pre-selected; the student can switch any of them off.
  const detected = detectSkills(description).filter((s) => !unpicked.includes(s))
  const selected = [...new Set([...detected, ...picked])]
  const options = [...new Set([...knownSkills, ...selected])]
  const toggle = (s: string) => {
    if (selected.includes(s)) {
      setPicked((v) => v.filter((x) => x !== s))
      setUnpicked((v) => [...v, s])
    } else {
      setUnpicked((v) => v.filter((x) => x !== s))
      setPicked((v) => [...v, s])
    }
  }
  const addCustom = () => {
    const s = normalise(custom)
    if (s) setPicked((v) => [...new Set([...v, s])])
    setUnpicked((v) => v.filter((x) => x !== s))
    setCustom('')
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const title = String(f.get('title') ?? '').trim()
    const link = String(f.get('link') ?? '').trim()
    if (!title) return setStatus({ ok: false, text: 'Give your project a title.' })
    if (link && !/^https?:\/\/\S+\.\S+/.test(link))
      return setStatus({ ok: false, text: 'Links need to start with https:// (for example a GitHub or Drive link).' })
    if (!selected.length) return setStatus({ ok: false, text: 'Pick at least one skill this project shows.' })
    setBusy(true)
    try {
      await addProject({ title, description: description.trim(), skills: selected, link }, files)
      formRef.current?.reset()
      setDescription('')
      setPicked([])
      setUnpicked([])
      setFiles([])
      setStatus({ ok: true, text: `“${title}” saved. Its skills are on your card.` })
    } catch (err) {
      setStatus({ ok: false, text: (err as Error).message })
    } finally {
      setBusy(false)
    }
  }

  return (
    <form ref={formRef} className="panel form" onSubmit={submit} noValidate>
      <h3>Add a project</h3>
      <label>
        Project title
        <input name="title" placeholder="e.g. Campus event website" required />
      </label>
      <label>
        What did you build, and what did you use?
        <textarea
          name="description"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g. A website for our coding club, built with HTML, CSS and JavaScript, hosted on GitHub."
        />
      </label>
      <fieldset>
        <legend>Skills it shows {detected.length > 0 && <small>· found in your description</small>}</legend>
        <div className="chips">
          {options.map((s) => (
            <button
              type="button"
              className="chip"
              aria-pressed={selected.includes(s)}
              key={s}
              onClick={() => toggle(s)}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="add-skill">
          <input
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                addCustom()
              }
            }}
            placeholder="Another skill"
            aria-label="Add another skill"
          />
          <button type="button" className="btn btn-secondary" onClick={addCustom} disabled={!custom.trim()}>
            Add
          </button>
        </div>
      </fieldset>
      <label>
        Link <small className="optional">optional</small>
        <input name="link" type="url" inputMode="url" placeholder="https://github.com/you/project" />
      </label>
      <div className="attach">
        <span className="attach-label">
          Attachments <small className="optional">optional · up to 10 MB each</small>
        </span>
        {files.length > 0 && (
          <div className="file-list">
            {files.map((f, i) => (
              <FileChip key={f.name + i} file={f} onRemove={() => setFiles((v) => v.filter((_, j) => j !== i))} />
            ))}
          </div>
        )}
        <label htmlFor={fileInput} className="dropzone">
          <Icon name="clip" />
          <span>
            <strong>Attach files</strong>
            <small>Screenshots, a report PDF or a zip of your code</small>
          </span>
        </label>
        <input
          id={fileInput}
          className="sr-only"
          type="file"
          multiple
          accept="image/*,.pdf,.zip,.doc,.docx,.ppt,.pptx"
          onChange={(e) => {
            // Copy the files before clearing the input; the state updater runs later.
            const picked = Array.from(e.target.files ?? [])
            setFiles((v) => [...v, ...picked])
            e.target.value = ''
          }}
        />
      </div>
      {status && (
        <p className={status.ok ? 'success' : 'error'} role={status.ok ? 'status' : 'alert'}>
          {status.ok && <Icon name="check" size={16} />} {status.text}
        </p>
      )}
      <button className="btn btn-primary wide" type="submit" disabled={busy}>
        {busy ? 'Saving…' : 'Save project'}
      </button>
    </form>
  )
}

function Projects({ go }: ScreenProps) {
  const { projects, skills, removeProject, profile } = useStore()
  return (
    <Shell screen="projects" go={go}>
      <Band
        title="My projects"
        back={() => go('home')}
        action={<span className="band-meta">{projects.length} saved</span>}
      />
      <main className="content">
        <div className="intro">
          <h2 className="h-lg">Your projects count as experience.</h2>
          <p>Add coursework or personal work. We’ll find the skills it shows and add them to your card.</p>
        </div>
        {!profile && (
          <div className="note">
            <Icon name="user" />
            <p>
              <strong>Make your card first.</strong> Your projects attach to it.{' '}
              <button className="link-btn" onClick={() => go('home')}>
                Make my card
              </button>
            </p>
          </div>
        )}
        <ProjectForm />
        <h2 className="list-title">Saved projects</h2>
        {projects.length === 0 ? (
          <div className="empty">
            <Icon name="folder" size={28} />
            <h3>No projects yet</h3>
            <p>Your first project is enough to start matching.</p>
          </div>
        ) : (
          <ul className="project-list">
            {projects.map((p) => (
              <li key={p.id} className="project-card">
                <div className="project-top">
                  <span className="row-icon">
                    <Icon name="folder" />
                  </span>
                  <div className="row-main">
                    <strong>{p.title}</strong>
                    <small>{p.skills.join(' · ')}</small>
                  </div>
                  <button
                    className="icon-btn"
                    aria-label={`Delete ${p.title}`}
                    onClick={() => {
                      if (window.confirm(`Delete “${p.title}” and its attachments from this device?`))
                        removeProject(p.id)
                    }}
                  >
                    <Icon name="trash" />
                  </button>
                </div>
                {p.description && <p className="project-desc">{p.description}</p>}
                {(p.link || p.files.length > 0) && (
                  <div className="file-list">
                    {p.link && (
                      <a className="file-chip" href={p.link} target="_blank" rel="noopener noreferrer">
                        <Icon name="link" size={15} />
                        <span className="file-name">{p.link.replace(/^https?:\/\//, '')}</span>
                      </a>
                    )}
                    {p.files.map((f) => (
                      <FileChip key={f.id} file={f} />
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
        {skills.length > 0 && (
          <section className="panel found">
            <h2>Skills your projects show</h2>
            <p>These are on your card. Every role is matched against them.</p>
            <ul className="tags">
              {skills.map((s) => (
                <li key={s}>
                  <Icon name="check" size={14} /> {s}
                </li>
              ))}
            </ul>
            <button className="btn btn-primary wide" onClick={() => go('search')}>
              See roles that fit <Icon name="arrow" size={18} />
            </button>
          </section>
        )}
      </main>
    </Shell>
  )
}

function ResumeCard() {
  const { resume, setResume, removeResume } = useStore()
  const [error, setError] = useState('')
  const input = useId()
  const pick = async (file?: File) => {
    if (!file) return
    setError('')
    try {
      await setResume(file)
    } catch (e) {
      setError((e as Error).message)
    }
  }
  return (
    <section className="panel resume" aria-labelledby="resume-h">
      <h2 id="resume-h">Résumé</h2>
      {resume ? (
        <div className="resume-file">
          <span className="row-icon">
            <Icon name="doc" />
          </span>
          <span className="row-main">
            <strong>{resume.name}</strong>
            <small>
              {fileSize(resume.size)} · uploaded {new Date(resume.uploadedAt).toLocaleDateString('en-IN')}
            </small>
          </span>
        </div>
      ) : (
        <p>One page is enough. Lead with your projects. PDF or Word, up to 5 MB.</p>
      )}
      <div className="resume-actions">
        <label htmlFor={input} className="btn btn-secondary">
          <Icon name="upload" size={18} /> {resume ? 'Replace' : 'Upload résumé'}
        </label>
        <input
          id={input}
          className="sr-only"
          type="file"
          accept=".pdf,.doc,.docx,application/pdf"
          onChange={(e) => {
            pick(e.target.files?.[0])
            e.target.value = ''
          }}
        />
        {resume && (
          <>
            <button className="btn btn-ghost" onClick={() => openFile(resume).catch((e: Error) => setError(e.message))}>
              View
            </button>
            <button className="btn btn-ghost danger" onClick={removeResume}>
              Remove
            </button>
          </>
        )}
      </div>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </section>
  )
}

function SearchResults({ go }: ScreenProps) {
  const [filters, setFilters] = useState(['Beginner-friendly', 'Paid'])
  const matches = useMatches()
  return (
    <Shell screen="search" go={go}>
      <Band
        title="Search"
        back={() => go('home')}
        action={
          <button className="icon-btn on-band" onClick={() => go('saved')} aria-label="Saved internships">
            <Icon name="bookmark" />
          </button>
        }
      >
        <div className="band-search">
          <label className="search-input">
            <Icon name="search" />
            <span className="sr-only">Search internships</span>
            <input placeholder="Search roles, skills or companies" />
          </label>
          <div className="chips">
            {filters.map((f) => (
              <button
                key={f}
                className="chip chip-on-band"
                aria-pressed="true"
                aria-label={`Remove filter ${f}`}
                onClick={() => setFilters((v) => v.filter((x) => x !== f))}
              >
                {f} <Icon name="x" size={14} />
              </button>
            ))}
            <button className="chip chip-on-band">
              <Icon name="plus" size={14} /> Filter
            </button>
          </div>
        </div>
      </Band>
      <main className="content">
        <div className="block-head">
          <div>
            <h2>{matches.length} internships</h2>
            <p>Best fit first · sample listings</p>
          </div>
          <label className="sort">
            Sort
            <select defaultValue="fit">
              <option value="fit">Fit</option>
              <option value="stipend">Stipend</option>
              <option value="new">Newest</option>
            </select>
          </label>
        </div>
        <div className="role-list">
          {matches.map(({ role }) => (
            <RoleCard key={role.id} role={role} onOpen={() => go('detail', role.id)} />
          ))}
        </div>
      </main>
    </Shell>
  )
}

function Detail({ go, roleId }: ScreenProps) {
  const { projects } = useStore()
  const role = roles.find((r) => r.id === roleId) ?? roles[0]!
  const m = matchRole(role, projects)
  const rows = [...m.rows].sort((a, b) => Number(b.essential) - Number(a.essential))
  const firstLearnable = rows.findIndex((r) => !r.essential)
  const next =
    m.missing.length === 0
      ? 'You show every essential skill. Start your application.'
      : m.missing.length === 1
        ? `${m.missing[0]} is your only gap. A short course or a small project closes it.`
        : `Start with ${m.missing[0]}, then ${m.missing.slice(1).join(' and ')}. Add a project for each as you learn.`
  return (
    <Shell screen="detail" go={go}>
      <Band
        title="Internship"
        back={() => go('search')}
        action={
          <button className="icon-btn on-band" onClick={() => go('saved')} aria-label="Save role">
            <Icon name="bookmark" />
          </button>
        }
      />
      <main className="content detail">
        <section className="role-head">
          <span className="logo lg" aria-hidden="true">
            {role.company[0]}
          </span>
          <div>
            <p className="company">
              {role.company}
              {role.lastVerifiedAt && (
                <span className="verified">
                  <Icon name="shield" size={15} /> Verified
                </span>
              )}
            </p>
            <h1 className="h-xl">{role.title}</h1>
            <p className="sample-note">Sample listing</p>
          </div>
          <dl className="fields">
            <div>
              <dt>Stipend</dt>
              <dd>{rupees(role.stipend)}/mo</dd>
            </div>
            <div>
              <dt>Where</dt>
              <dd>{where(role)}</dd>
            </div>
            <div>
              <dt>Length</dt>
              <dd>{months(role)}</dd>
            </div>
          </dl>
        </section>

        <section className="id-match" aria-labelledby="match-h">
          <div className="block-head">
            <div>
              <h2 id="match-h">Your card against this role</h2>
              <p>Essential skills get you started. The rest you learn on the job.</p>
            </div>
            <span className={`fit-pill fit-${m.fit}`}>
              <Icon name={fitIcon[m.fit]} size={15} /> {fitLabel[m.fit]}
            </span>
          </div>
          {/* Two cards held side by side: each row's evidence sits on your card, its skill on the role card. */}
          <div className="match-grid" aria-label="Your skills against this role">
            <div className="mc-bg mc-you" style={{ gridRow: `1 / span ${rows.length + 1}` }} aria-hidden="true" />
            <div className="mc-bg mc-role" style={{ gridRow: `1 / span ${rows.length + 1}` }} aria-hidden="true" />
            <div className="mc-head mc-head-you">
              <span className="id-stripe" />
              <strong>Your card</strong>
              <small>
                {projects.length} {projects.length === 1 ? 'project' : 'projects'}
              </small>
            </div>
            <div className="mc-head mc-head-role">
              <span className={`lanyard-thin fit-${m.fit}`} />
              <strong>Role card</strong>
              <small>{role.company}</small>
            </div>
            {rows.map((r, i) => {
              const state = r.has ? 'yes' : r.essential ? 'no' : 'later'
              const pos = { gridRow: i + 2, animationDelay: `${120 + i * 70}ms` }
              const edge = i === firstLearnable && i > 0 ? ' group-start' : ''
              return (
                <div className="match-row" key={r.skill}>
                  <span className={`cell you${edge}`} style={pos}>
                    {r.has ? (
                      <>
                        Shown in <strong>{r.has}</strong>
                      </>
                    ) : r.essential ? (
                      'Not on your card yet'
                    ) : (
                      'Learn on the job'
                    )}
                  </span>
                  <span className={`mark ${state}`} style={pos} aria-hidden="true">
                    <Icon name={state === 'yes' ? 'check' : state === 'no' ? 'x' : 'ring'} size={16} />
                  </span>
                  <span className={`cell skill${edge}`} style={pos}>
                    <strong>{r.skill}</strong>
                    <small>{r.essential ? 'Essential' : 'Learnable'}</small>
                  </span>
                </div>
              )
            })}
          </div>
          <div className="next-step">
            <Icon name="arrow" />
            <p>
              <strong>Next step:</strong> {next}
            </p>
            {m.missing.length > 0 && (
              <button className="link-btn" onClick={() => go('projects')}>
                Add a project
              </button>
            )}
          </div>
        </section>

        <section className="prose">
          <h2>Role summary</h2>
          <p>{role.description}</p>
        </section>
        <section className="panel who">
          <h2>{role.level === 'beginner' ? 'This role is designed for beginners.' : 'Some experience helps here.'}</h2>
          <p>
            {role.level === 'beginner'
              ? 'You can apply with course or personal projects. Previous work experience is not required.'
              : 'Show a project that uses the essential skills, and say what you would learn next.'}
          </p>
        </section>
        {role.id === 1 && (
          <section className="prose">
            <h2>Peer notes</h2>
            <p>Short notes from students and alumni (sample)</p>
            <blockquote>
              “The mentor gave clear starter tasks. Asking questions was encouraged.”
              <footer>Ananya, former intern</footer>
            </blockquote>
            <blockquote>
              “Show one project you can explain well. They care more about how you learn.”
              <footer>Rohan, college alumnus</footer>
            </blockquote>
          </section>
        )}
        <div className="sticky-cta">
          <button className="btn btn-primary wide" onClick={() => go('checklist', role.id)}>
            Start application <Icon name="arrow" size={18} />
          </button>
        </div>
      </main>
    </Shell>
  )
}

function Checklist({ go, roleId }: ScreenProps) {
  const { resume, projects } = useStore()
  const role = roles.find((r) => r.id === roleId) ?? roles[0]!
  const [manual, setManual] = useState([false, false])
  const evidence = projects.filter((p) => p.link || p.files.length).length
  const done = [!!resume, evidence > 0, ...manual].filter(Boolean).length
  const toggle = (i: number) => setManual((v) => v.map((x, j) => (j === i ? !x : x)))
  return (
    <Shell screen="checklist" go={go}>
      <Band title="Application checklist" back={() => go('detail', role.id)} />
      <main className="content">
        <Steps current={4} label="Apply" />
        <div className="intro">
          <h2 className="h-lg">Get ready to apply</h2>
          <p>
            {role.company} · {role.title}
          </p>
        </div>
        <div
          className="progress"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={4}
          aria-valuenow={done}
          aria-label="Checklist progress"
        >
          <span style={{ width: `${done * 25}%` }} />
        </div>
        <p className="progress-copy">{done} of 4 complete</p>
        <ResumeCard />
        <ul className="rows checklist">
          <li>
            <div className="row check-row" aria-label={`Résumé ${resume ? 'uploaded' : 'not uploaded yet'}`}>
              <span className={`box ${resume ? 'on' : ''}`}>{resume && <Icon name="check" size={16} />}</span>
              <span className="row-main">
                <strong>Résumé uploaded</strong>
                <small>{resume ? resume.name : 'Upload it above'}</small>
              </span>
            </div>
          </li>
          <li>
            <button className="row check-row" onClick={() => go('projects')}>
              <span className={`box ${evidence ? 'on' : ''}`}>{evidence > 0 && <Icon name="check" size={16} />}</span>
              <span className="row-main">
                <strong>Project links or files added</strong>
                <small>
                  {evidence
                    ? `${evidence} ${evidence === 1 ? 'project has' : 'projects have'} a link or attachment`
                    : 'Attach a link or file to a project'}
                </small>
              </span>
              <Icon name="chevron" size={18} />
            </button>
          </li>
          {(
            [
              ['Eligibility confirmed', 'Confirm your study year and availability'],
              ['Cover note written', 'A short note is enough, 100–150 words'],
            ] as const
          ).map(([title, detail], i) => (
            <li key={title}>
              <button className="row check-row" aria-pressed={manual[i]} onClick={() => toggle(i)}>
                <span className={`box ${manual[i] ? 'on' : ''}`}>{manual[i] && <Icon name="check" size={16} />}</span>
                <span className="row-main">
                  <strong>{title}</strong>
                  <small>{detail}</small>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="note">
          <Icon name="lock" />
          <p>
            <strong>Your information stays private.</strong> Your projects and résumé stay on this device until you
            apply.
          </p>
        </div>
        <button className="btn btn-primary wide" disabled={done < 4} onClick={() => go('tracker')}>
          {done < 4 ? `Finish ${4 - done} more to submit` : 'Submit application'} <Icon name="arrow" size={18} />
        </button>
        {done < 4 && (
          <button className="btn btn-ghost wide" onClick={() => go('tracker')}>
            Skip to my applications
          </button>
        )}
      </main>
    </Shell>
  )
}

const stages = ['Submitted', 'Viewed', 'Shortlisted', 'Decision']

function Tracker({ go }: ScreenProps) {
  const applications = [
    {
      role: 'Web Development Intern',
      company: 'Northstar Labs',
      stage: 2,
      note: 'Usually replies in 7–10 days',
      closed: false,
    },
    {
      role: 'Data Analysis Intern',
      company: 'Fieldnote Analytics',
      stage: 1,
      note: 'Usually replies in 5–7 days',
      closed: false,
    },
    {
      role: 'Product Intern',
      company: 'Clearbox Studio',
      stage: 4,
      note: 'Decision received 3 days ago',
      closed: true,
    },
  ]
  return (
    <Shell screen="tracker" go={go}>
      <Band title="Applications" back={() => go('home')} action={<span className="band-meta">3 total</span>} />
      <main className="content">
        <div className="intro">
          <h2 className="h-lg">Keep track without guessing.</h2>
          <p>2 in progress, 1 decision. We’ll show what changed and what you can do next. Sample applications.</p>
        </div>
        <section className="stageboard" aria-label="Application stages">
          <div className="stage-scale" aria-hidden="true">
            <span />
            {stages.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          {applications.map((app) => (
            <article className={`stage-row ${app.closed ? 'closed' : ''}`} key={app.role}>
              <div className="stage-who">
                <span className="logo" aria-hidden="true">
                  {app.company[0]}
                </span>
                <span>
                  <strong>{app.role}</strong>
                  <small>{app.company}</small>
                  <span className={`status ${app.closed ? 'status-closed' : 'status-live'}`}>
                    {app.closed ? 'Not selected' : 'In progress'}
                  </span>
                </span>
              </div>
              <ol className="stage-line" aria-label={`Reached ${stages[app.stage - 1]}`}>
                {stages.map((s, i) => (
                  <li key={s} className={i < app.stage ? 'reached' : ''}>
                    <span className="node">{i < app.stage ? <Icon name="check" size={13} /> : null}</span>
                    <span className="stage-name">{s}</span>
                  </li>
                ))}
              </ol>
              <p className="reply">
                <Icon name="clock" size={16} /> {app.note}
              </p>
              {app.closed && (
                <div className="tip">
                  <strong>Improvement tip</strong>
                  <p>
                    Add a short outcome to each project, such as “used by 40 students.” It helps employers see your
                    impact.
                  </p>
                  <button className="link-btn" onClick={() => go('projects')}>
                    Update projects <Icon name="arrow" size={16} />
                  </button>
                </div>
              )}
            </article>
          ))}
        </section>
        <button className="btn btn-primary wide" onClick={() => go('search')}>
          Find more internships
        </button>
      </main>
    </Shell>
  )
}

function Saved({ go }: ScreenProps) {
  const [items, setItems] = useState(roles.slice(0, 2))
  return (
    <Shell screen="saved" go={go}>
      <Band title="Saved" back={() => go('search')} action={<span className="band-meta">{items.length} saved</span>} />
      <main className="content">
        <div className="intro">
          <h2 className="h-lg">Roles to come back to</h2>
          <p>We’ll tell you if a saved listing changes or closes. Sample listings.</p>
        </div>
        {items.length === 0 ? (
          <div className="empty">
            <Icon name="bookmark" size={28} />
            <h3>Nothing saved yet</h3>
            <p>Tap the bookmark on any role to keep it here.</p>
          </div>
        ) : (
          <div className="role-list">
            {items.map((role) => (
              <RoleCard
                key={role.id}
                role={role}
                onOpen={() => go('detail', role.id)}
                extra={
                  <button className="remove" onClick={() => setItems((v) => v.filter((x) => x !== role))}>
                    Remove from saved
                  </button>
                }
              />
            ))}
          </div>
        )}
        <button className="btn btn-secondary wide" onClick={() => go('search')}>
          Browse more internships
        </button>
      </main>
    </Shell>
  )
}

function Notifications({ go }: ScreenProps) {
  const [read, setRead] = useState(false)
  const updates: { time: string; title: string; text: string; action: string; target: Screen; id?: number }[] = [
    {
      time: 'Today, 10:24 AM',
      title: 'Your application was viewed',
      text: 'Northstar Labs viewed your application for Web Development Intern.',
      action: 'View application',
      target: 'tracker',
    },
    {
      time: 'Yesterday',
      title: 'A saved role closes soon',
      text: 'Data Analysis Intern at Fieldnote Analytics closes in 3 days.',
      action: 'View role',
      target: 'detail',
      id: 2,
    },
    {
      time: 'Monday',
      title: 'New beginner roles added',
      text: '5 new paid internships match your Web and Data interests.',
      action: 'See matches',
      target: 'search',
    },
  ]
  return (
    <Shell screen="notifications" go={go}>
      <Band
        title="Notifications"
        back={() => go('home')}
        action={
          <button className="band-text-btn" onClick={() => setRead(true)} disabled={read}>
            Mark read
          </button>
        }
      />
      <main className="content">
        <div className="note">
          <Icon name="bell" />
          <p>
            <strong>Application updates are on.</strong> We only send useful progress and deadline alerts. These are
            sample updates.
          </p>
        </div>
        <ul className="feed">
          {updates.map((item, index) => (
            <li className={`feed-item ${!read && index < 2 ? 'unread' : ''}`} key={item.title}>
              <span className="feed-dot" aria-label={!read && index < 2 ? 'Unread' : undefined} />
              <div>
                <time>{item.time}</time>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
                <button className="link-btn" onClick={() => go(item.target, item.id)}>
                  {item.action} <Icon name="arrow" size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </Shell>
  )
}

function Profile({ go }: ScreenProps) {
  const { projects, skills, resume, profile } = useStore()
  const parts = [!!profile, projects.length > 0, projects.some((p) => p.link || p.files.length), !!resume]
  const complete = Math.round((parts.filter(Boolean).length / parts.length) * 100)
  const menu: { icon: IconName; title: string; detail: string; target: Screen }[] = [
    {
      icon: 'folder',
      title: 'My projects',
      detail: `${projects.length} ${projects.length === 1 ? 'project' : 'projects'} · ${skills.length} skills`,
      target: 'projects',
    },
    { icon: 'bookmark', title: 'Saved internships', detail: '2 saved roles (sample)', target: 'saved' },
    { icon: 'file', title: 'My applications', detail: '2 in progress · 1 decision (sample)', target: 'tracker' },
    { icon: 'bell', title: 'Notifications', detail: '2 unread updates', target: 'notifications' },
    { icon: 'settings', title: 'Settings & privacy', detail: 'Preferences and your data', target: 'settings' },
  ]
  return (
    <Shell screen="profile" go={go}>
      <Band
        title="Profile"
        action={
          <button className="icon-btn on-band" onClick={() => go('settings')} aria-label="Open settings">
            <Icon name="settings" />
          </button>
        }
      />
      <main className="content">
        <StudentId go={go} />
        <div className="completeness">
          <div
            className="progress"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={complete}
            aria-label="Profile completeness"
          >
            <span style={{ width: `${complete}%` }} />
          </div>
          <p>Profile {complete}% complete.</p>
        </div>
        <ResumeCard />
        <nav className="rows menu" aria-label="Profile options">
          {menu.map((item) => (
            <button key={item.title} className="row" onClick={() => go(item.target)}>
              <span className="row-icon">
                <Icon name={item.icon} />
              </span>
              <span className="row-main">
                <strong>{item.title}</strong>
                <small>{item.detail}</small>
              </span>
              <Icon name="chevron" size={18} />
            </button>
          ))}
        </nav>
        <button className="row admin-link" onClick={() => go('admin')}>
          <span className="row-icon">
            <Icon name="grid" />
          </span>
          <span className="row-main">
            <strong>Placement cell admin preview</strong>
            <small>See how staff manage listings</small>
          </span>
          <Icon name="arrow" size={18} />
        </button>
      </main>
    </Shell>
  )
}

function Settings({ go }: ScreenProps) {
  const { clearAll } = useStore()
  const [preferences, setPreferences] = useState({ application: true, deadlines: true, recommendations: false })
  const [cleared, setCleared] = useState(false)
  type Key = keyof typeof preferences
  const toggles: [Key, string, string][] = [
    ['application', 'Application updates', 'Status changes and employer activity'],
    ['deadlines', 'Deadline reminders', 'Alerts for saved roles closing soon'],
    ['recommendations', 'Weekly recommendations', 'A short digest of new matching roles'],
  ]
  const links = (items: [string, string?][]) =>
    items.map(([title, detail]) => (
      <button className="row" key={title}>
        <span className="row-main">
          <strong>{title}</strong>
          {detail && <small>{detail}</small>}
        </span>
        <Icon name="chevron" size={18} />
      </button>
    ))
  return (
    <Shell screen="settings" go={go}>
      <Band title="Settings & privacy" back={() => go('profile')} />
      <main className="content settings">
        <section>
          <h2 className="group-title">Notifications</h2>
          <div className="rows">
            {toggles.map(([key, title, detail]) => (
              <div className="row" key={key}>
                <span className="row-main">
                  <strong id={`t-${key}`}>{title}</strong>
                  <small>{detail}</small>
                </span>
                <button
                  role="switch"
                  aria-checked={preferences[key]}
                  aria-labelledby={`t-${key}`}
                  className="switch"
                  onClick={() => setPreferences((v) => ({ ...v, [key]: !v[key] }))}
                >
                  <span />
                </button>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="group-title">Job preferences</h2>
          <div className="rows">
            {links([
              ['Role interests', 'Web, Data'],
              ['Work preference', 'Remote or hybrid'],
              ['Minimum stipend', '₹8,000 / month'],
            ])}
          </div>
        </section>
        <section>
          <h2 className="group-title">Privacy & account</h2>
          <div className="rows">
            {links([['Help and accessibility', 'Get support or report a problem']])}
            <button
              className="row danger-row"
              onClick={() => {
                if (
                  window.confirm(
                    'Delete your card, projects, attachments and résumé from this device? This can’t be undone.',
                  )
                ) {
                  clearAll()
                  setCleared(true)
                }
              }}
            >
              <span className="row-main">
                <strong>Delete my data</strong>
                <small>
                  {cleared ? 'Deleted from this device' : 'Removes your card, projects and résumé from this device'}
                </small>
              </span>
              <Icon name="trash" size={18} />
            </button>
          </div>
        </section>
        <div className="note">
          <Icon name="lock" />
          <p>
            <strong>Your data stays on this device.</strong> InternPath doesn’t upload your projects or résumé anywhere
            yet. Employers will only see what you include in an application.
          </p>
        </div>
      </main>
    </Shell>
  )
}

function Admin({ go }: ScreenProps) {
  const adminNav: [string, IconName][] = [
    ['Listings', 'grid'],
    ['Students', 'users'],
    ['Applications', 'file'],
    ['Reports', 'chart'],
  ]
  return (
    <div className="admin">
      <aside className="rail admin-rail">
        <Brand />
        <nav aria-label="Admin">
          {adminNav.map(([label, icon], i) => (
            <button key={label} className="nav-item" aria-current={i === 0 ? 'page' : undefined}>
              <Icon name={icon} size={20} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="rail-id">
          <span className="avatar">PC</span>
          <span>
            <strong>Placement Cell</strong>
            <small>Admin account</small>
          </span>
        </div>
      </aside>
      <main className="admin-main">
        <header className="admin-top">
          <div>
            <h1 className="h-xl">Internship listings</h1>
            <p>Review, verify and maintain beginner-friendly opportunities. Figures below are sample data.</p>
          </div>
          <div className="admin-actions">
            <button className="btn btn-secondary" onClick={() => go('home')}>
              Open student app
            </button>
            <button className="btn btn-primary">
              <Icon name="plus" size={18} /> Add listing
            </button>
          </div>
        </header>
        <dl className="admin-summary" aria-label="This month (sample data)">
          <div>
            <dt>Listings live</dt>
            <dd>48</dd>
            <small>6 added this month</small>
          </div>
          <div>
            <dt>Students active</dt>
            <dd>326</dd>
            <small>72 active today</small>
          </div>
          <div>
            <dt>Applications this week</dt>
            <dd>84</dd>
            <small>Up 12% on last week</small>
          </div>
        </dl>
        <section className="table-card">
          <div className="table-tools">
            <div>
              <h2>All listings</h2>
              <p>48 total · 4 need review</p>
            </div>
            <div className="table-actions">
              <label className="search-input small">
                <Icon name="search" size={18} />
                <span className="sr-only">Search listings</span>
                <input placeholder="Search listings" />
              </label>
              <button className="btn btn-secondary">Filter</button>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  {['Role', 'Company', 'Level', 'Verified', 'Last checked', 'Actions'].map((h) => (
                    <th key={h} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {roles.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <strong>{r.title}</strong>
                      <small>
                        {r.stipend ? 'Paid' : 'Unpaid'} · {months(r)}
                      </small>
                    </td>
                    <td>{r.company}</td>
                    <td>
                      <span className="level">{r.level[0]!.toUpperCase() + r.level.slice(1)}</span>
                    </td>
                    <td>
                      {r.lastVerifiedAt ? (
                        <span className="verified">
                          <Icon name="shield" size={15} /> Verified
                        </span>
                      ) : (
                        <span className="pending">
                          <Icon name="clock" size={15} /> Pending
                        </span>
                      )}
                    </td>
                    <td>{checked(r)}</td>
                    <td className="cell-actions">
                      <button className="link-btn">Edit</button>
                      <button className="icon-btn" aria-label={`More options for ${r.title}`}>
                        <Icon name="more" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <footer className="table-foot">
            <span>Showing 1–{roles.length} of 48 listings</span>
            <div>
              <button className="btn btn-secondary" disabled>
                Previous
              </button>
              <button className="btn btn-secondary">Next</button>
            </div>
          </footer>
        </section>
      </main>
    </div>
  )
}

const screens = {
  home: Home,
  projects: Projects,
  search: SearchResults,
  detail: Detail,
  checklist: Checklist,
  tracker: Tracker,
  saved: Saved,
  notifications: Notifications,
  profile: Profile,
  settings: Settings,
  admin: Admin,
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [roleId, setRoleId] = useState(roles[0]!.id)
  const go: Go = (next, id) => {
    if (id !== undefined) setRoleId(id)
    setScreen(next)
    window.scrollTo({ top: 0 })
  }
  const Current = screens[screen]
  return (
    <StoreProvider>
      <Current go={go} roleId={roleId} />
    </StoreProvider>
  )
}
