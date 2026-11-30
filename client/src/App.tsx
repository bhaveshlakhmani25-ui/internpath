import { useState, type FormEvent, type ReactNode } from 'react'
import { fitLabel, internships, rupees, student, type Fit, type Internship } from './lib/fixtures'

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
type Go = (screen: Screen) => void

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
  pin: (
    <>
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2" />
    </>
  ),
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
        <div className="rail-id">
          <span className="avatar">{student.initials}</span>
          <span>
            <strong>{student.name}</strong>
            <small>
              {student.course.replace('Computer Science', 'CSE')} · Year {student.year}
            </small>
          </span>
        </div>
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

function StudentId({ go, compact = false }: { go: Go; compact?: boolean }) {
  return (
    <section className="id-card" aria-label="Your student card">
      <div className="id-stripe" />
      <div className="id-body">
        <div className="id-photo" aria-hidden="true">
          {student.initials}
        </div>
        <dl className="id-fields">
          <div>
            <dt>Student</dt>
            <dd className="id-name">{student.name}</dd>
          </div>
          <div>
            <dt>Course</dt>
            <dd>
              {student.course} · Year {student.year}
            </dd>
          </div>
          <div>
            <dt>Evidence</dt>
            <dd>
              {student.projects.length} projects · {student.skills.length} skills
            </dd>
          </div>
        </dl>
      </div>
      {!compact && (
        <ul className="tags" aria-label="Skills on your card">
          {student.skills.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      )}
      <div className="id-foot">
        <Barcode value={student.id} />
        <span className="id-no">{student.id}</span>
        <button className="link-btn" onClick={() => go('projects')}>
          {compact ? 'Edit' : 'Add a project'} <Icon name="arrow" size={16} />
        </button>
      </div>
    </section>
  )
}

const fitIcon: Record<Fit, IconName> = { good: 'check', learning: 'ring', notyet: 'x' }

function RoleCard({ item, onOpen, extra }: { item: Internship; onOpen: () => void; extra?: ReactNode }) {
  return (
    <article className="role-card">
      <div className={`lanyard fit-${item.fit}`}>
        <Icon name={fitIcon[item.fit]} size={16} />
        <strong>{fitLabel[item.fit]}</strong>
        <span>{item.reason}</span>
      </div>
      <div className="role-body">
        <span className="logo" aria-hidden="true">
          {item.company[0]}
        </span>
        <div>
          <h3>{item.title}</h3>
          <p className="company">
            {item.company}
            {item.verified && (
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
          <dd>{rupees(item.stipend)}/mo</dd>
        </div>
        <div>
          <dt>Where</dt>
          <dd>{item.location}</dd>
        </div>
        <div>
          <dt>Checked</dt>
          <dd>{item.checked}</dd>
        </div>
      </dl>
      <div className="role-foot">
        <span className="open-tag">Open to first-time applicants</span>
        <button className="btn btn-ghost" onClick={onOpen}>
          View role <Icon name="arrow" size={16} />
        </button>
      </div>
      {extra}
    </article>
  )
}

function Home({ go }: { go: Go }) {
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
            <button className="avatar on-band-avatar" onClick={() => go('profile')} aria-label="Open profile">
              {student.initials}
            </button>
          </>
        }
      >
        <div className="hello">
          <h1>Hi, Priya</h1>
          <p>Let’s find an internship that meets you where you are.</p>
          <button className="search-field" onClick={() => go('search')}>
            <Icon name="search" /> Search roles, skills or companies
          </button>
        </div>
      </Band>
      <main className="content overlap">
        <StudentId go={go} />
        <section className="block">
          <h2>Explore by fit</h2>
          <div className="chips">
            {chips.map((chip, i) => (
              <button className="chip" aria-pressed={i === 0} key={chip} onClick={() => go('search')}>
                {chip}
              </button>
            ))}
          </div>
        </section>
        <section className="block">
          <div className="block-head">
            <div>
              <h2>Roles your card opens</h2>
              <p>Matched to the skills on your card</p>
            </div>
            <button className="link-btn" onClick={() => go('search')}>
              See all 12
            </button>
          </div>
          <div className="role-list">
            {internships.slice(0, 2).map((item) => (
              <RoleCard key={item.title} item={item} onOpen={() => go('detail')} />
            ))}
          </div>
        </section>
      </main>
    </Shell>
  )
}

function Projects({ go }: { go: Go }) {
  const [saved, setSaved] = useState(false)
  const [tags, setTags] = useState(['Python', 'HTML', 'Excel'])
  const options = ['Python', 'HTML', 'Excel', 'SQL', 'Figma']
  const submit = (event: FormEvent) => {
    event.preventDefault()
    setSaved(true)
  }
  const toggle = (t: string) => setTags((v) => (v.includes(t) ? v.filter((x) => x !== t) : [...v, t]))
  return (
    <Shell screen="projects" go={go}>
      <Band title="My projects" back={() => go('home')} action={<span className="band-meta">2 saved</span>} />
      <main className="content">
        <Steps current={1} label="Show your work" />
        <div className="intro">
          <h2 className="h-lg">Your projects count as experience.</h2>
          <p>Add coursework or personal work. We’ll find the skills it shows and add them to your card.</p>
        </div>
        <form className="panel form" onSubmit={submit}>
          <h3>Add a project</h3>
          <label>
            Project title
            <input name="title" placeholder="e.g. Campus event website" />
          </label>
          <label>
            Short description
            <textarea name="description" placeholder="What did you build, and what did you use?" rows={3} />
          </label>
          <fieldset>
            <legend>Skills it shows</legend>
            <div className="chips">
              {options.map((t) => (
                <button
                  type="button"
                  className="chip"
                  aria-pressed={tags.includes(t)}
                  key={t}
                  onClick={() => toggle(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </fieldset>
          <button className="btn btn-secondary wide" type="submit">
            {saved ? (
              <>
                <Icon name="check" size={18} /> Project saved
              </>
            ) : (
              'Save project'
            )}
          </button>
        </form>
        <h2 className="list-title">Saved projects</h2>
        <ul className="rows">
          {student.projects.map((p) => (
            <li key={p.title} className="row">
              <span className="row-icon">
                <Icon name="folder" />
              </span>
              <span className="row-main">
                <strong>{p.title}</strong>
                <small>{p.skills.join(' · ')}</small>
              </span>
              <button className="icon-btn" aria-label={`More options for ${p.title}`}>
                <Icon name="more" />
              </button>
            </li>
          ))}
        </ul>
        <section className="panel found">
          <h2>Skills your projects show</h2>
          <p>We found these across your project descriptions. They go on your card.</p>
          <ul className="tags">
            {student.skills.map((s) => (
              <li key={s}>
                <Icon name="check" size={14} /> {s}
              </li>
            ))}
          </ul>
          <button className="btn btn-primary wide" onClick={() => go('search')}>
            Looks right <Icon name="arrow" size={18} />
          </button>
        </section>
      </main>
    </Shell>
  )
}

function SearchResults({ go }: { go: Go }) {
  const [filters, setFilters] = useState(['Beginner-friendly', 'Paid'])
  return (
    <Shell screen="search" go={go}>
      <Band
        title="Search"
        back={() => go('projects')}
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
            <input defaultValue="beginner web internship" />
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
            <h2>12 internships</h2>
            <p>Best fit first</p>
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
          {internships.map((item) => (
            <RoleCard key={item.title} item={item} onOpen={() => go('detail')} />
          ))}
        </div>
      </main>
    </Shell>
  )
}

const match = [
  { skill: 'HTML & CSS', has: 'Club website', need: 'essential' },
  { skill: 'Git basics', has: 'Club website', need: 'essential' },
  { skill: 'JavaScript basics', has: null, need: 'essential' },
  { skill: 'React components', has: null, need: 'learnable' },
  { skill: 'Writing test cases', has: null, need: 'learnable' },
  { skill: 'Product teamwork', has: null, need: 'learnable' },
] as const

function Detail({ go }: { go: Go }) {
  const role = internships[0]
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
            N
          </span>
          <div>
            <p className="company">
              {role.company}
              <span className="verified">
                <Icon name="shield" size={15} /> Verified
              </span>
            </p>
            <h1 className="h-xl">{role.title}</h1>
          </div>
          <dl className="fields">
            <div>
              <dt>Stipend</dt>
              <dd>{rupees(role.stipend)}/mo</dd>
            </div>
            <div>
              <dt>Where</dt>
              <dd>{role.location}</dd>
            </div>
            <div>
              <dt>Length</dt>
              <dd>{role.duration}</dd>
            </div>
          </dl>
        </section>

        <section className="id-match" aria-labelledby="match-h">
          <div className="block-head">
            <div>
              <h2 id="match-h">Your card against this role</h2>
              <p>Essential skills get you started. The rest you learn on the job.</p>
            </div>
            <span className={`fit-pill fit-${role.fit}`}>
              <Icon name="check" size={15} /> {fitLabel[role.fit]}
            </span>
          </div>
          <div className="match-cards">
            <div className="mc mc-you">
              <div className="id-stripe" />
              <strong>Your card</strong>
              <small>{student.name}</small>
            </div>
            <div className="mc mc-role">
              <div className={`lanyard-thin fit-${role.fit}`} />
              <strong>Role card</strong>
              <small>{role.company}</small>
            </div>
          </div>
          <ol className="match-rows">
            {match.map((m, i) => (
              <li key={m.skill} className={m.need} style={{ animationDelay: `${120 + i * 70}ms` }}>
                <span className={`mark ${m.has ? 'yes' : m.need === 'essential' ? 'no' : 'later'}`}>
                  <Icon name={m.has ? 'check' : m.need === 'essential' ? 'x' : 'ring'} size={16} />
                </span>
                <span className="you">
                  {m.has ? (
                    <>
                      Shown in <strong>{m.has}</strong>
                    </>
                  ) : m.need === 'essential' ? (
                    'Not on your card yet'
                  ) : (
                    'Learn on the job'
                  )}
                </span>
                <span className="skill">
                  <strong>{m.skill}</strong>
                  <small>{m.need === 'essential' ? 'Essential' : 'Learnable'}</small>
                </span>
              </li>
            ))}
          </ol>
          <div className="next-step">
            <Icon name="arrow" />
            <p>
              <strong>Next step:</strong> a short JavaScript basics course closes your only gap.
            </p>
            <button className="link-btn">Learn this</button>
          </div>
        </section>

        <section className="prose">
          <h2>Role summary</h2>
          <p>
            Help build and test simple pages for Northstar’s learning platform. You’ll work with a small product team
            and get weekly feedback.
          </p>
        </section>
        <section className="panel who">
          <h2>This role is designed for beginners.</h2>
          <p>You can apply if you’ve built at least one small web project. Previous work experience is not required.</p>
        </section>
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
        <div className="sticky-cta">
          <button className="btn btn-primary wide" onClick={() => go('checklist')}>
            Start application <Icon name="arrow" size={18} />
          </button>
        </div>
      </main>
    </Shell>
  )
}

function Checklist({ go }: { go: Go }) {
  const [checked, setChecked] = useState([true, true, false, false])
  const steps = [
    ['Résumé uploaded', 'priya_resume.pdf · 1 page'],
    ['Project links added', '2 project links ready'],
    ['Eligibility confirmed', 'Confirm your study year and availability'],
    ['Cover note written', 'A short note is enough, 100–150 words'],
  ]
  const done = checked.filter(Boolean).length
  const toggle = (index: number) => setChecked((values) => values.map((value, i) => (i === index ? !value : value)))
  return (
    <Shell screen="checklist" go={go}>
      <Band title="Application checklist" back={() => go('detail')} />
      <main className="content">
        <Steps current={4} label="Apply" />
        <div className="intro">
          <h2 className="h-lg">Get ready to apply</h2>
          <p>Northstar Labs · Web Development Intern</p>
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
        <ul className="rows checklist">
          {steps.map(([title, description], i) => (
            <li key={title}>
              <button className="row check-row" aria-pressed={checked[i]} onClick={() => toggle(i)}>
                <span className="box">{checked[i] && <Icon name="check" size={16} />}</span>
                <span className="row-main">
                  <strong>{title}</strong>
                  <small>{description}</small>
                </span>
                <Icon name="chevron" size={18} />
              </button>
            </li>
          ))}
        </ul>
        <a className="row resource" href="#templates">
          <span className="row-icon">
            <Icon name="doc" />
          </span>
          <span className="row-main">
            <strong>Résumé starter templates</strong>
            <small>Simple, project-first templates for beginners</small>
          </span>
          <Icon name="arrow" size={18} />
        </a>
        <div className="note">
          <Icon name="lock" />
          <p>
            <strong>Your information stays private.</strong> We only share your application with this employer.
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

function Tracker({ go }: { go: Go }) {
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
      <Band title="Applications" back={() => go('checklist')} action={<span className="band-meta">3 total</span>} />
      <main className="content">
        <Steps current={5} label="Track" />
        <div className="intro">
          <h2 className="h-lg">Keep track without guessing.</h2>
          <p>2 in progress, 1 decision. We’ll show what changed and what you can do next.</p>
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
                </span>
                <span className={`status ${app.closed ? 'status-closed' : 'status-live'}`}>
                  {app.closed ? 'Not selected' : 'In progress'}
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

function Saved({ go }: { go: Go }) {
  const [items, setItems] = useState(internships.slice(0, 2))
  return (
    <Shell screen="saved" go={go}>
      <Band title="Saved" back={() => go('search')} action={<span className="band-meta">{items.length} saved</span>} />
      <main className="content">
        <div className="intro">
          <h2 className="h-lg">Roles to come back to</h2>
          <p>We’ll tell you if a saved listing changes or closes.</p>
        </div>
        {items.length === 0 ? (
          <div className="empty">
            <Icon name="bookmark" size={28} />
            <h3>Nothing saved yet</h3>
            <p>Tap the bookmark on any role to keep it here.</p>
          </div>
        ) : (
          <div className="role-list">
            {items.map((item) => (
              <RoleCard
                key={item.title}
                item={item}
                onOpen={() => go('detail')}
                extra={
                  <button className="remove" onClick={() => setItems((v) => v.filter((x) => x !== item))}>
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

function Notifications({ go }: { go: Go }) {
  const [read, setRead] = useState(false)
  const updates: { time: string; title: string; text: string; action: string; target: Screen }[] = [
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
            <strong>Application updates are on.</strong> We only send useful progress and deadline alerts.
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
                <button className="link-btn" onClick={() => go(item.target)}>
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

function Profile({ go }: { go: Go }) {
  const menu: { icon: IconName; title: string; detail: string; target: Screen }[] = [
    { icon: 'folder', title: 'My projects', detail: '2 projects · 5 skills', target: 'projects' },
    { icon: 'bookmark', title: 'Saved internships', detail: '2 saved roles', target: 'saved' },
    { icon: 'file', title: 'My applications', detail: '2 in progress · 1 decision', target: 'tracker' },
    { icon: 'bell', title: 'Notifications', detail: '2 unread updates', target: 'notifications' },
    { icon: 'settings', title: 'Settings & privacy', detail: 'Preferences and account', target: 'settings' },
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
            aria-valuenow={75}
            aria-label="Profile completeness"
          >
            <span style={{ width: '75%' }} />
          </div>
          <p>
            Profile 75% complete.{' '}
            <button className="link-btn" onClick={() => go('projects')}>
              Add a project outcome
            </button>
          </p>
        </div>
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

function Settings({ go }: { go: Go }) {
  const [preferences, setPreferences] = useState({ application: true, deadlines: true, recommendations: false })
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
            {links([
              ['Data and privacy', 'See what InternPath stores'],
              ['Help and accessibility', 'Get support or report a problem'],
              ['Sign out'],
            ])}
          </div>
        </section>
        <div className="note">
          <Icon name="lock" />
          <p>
            <strong>Your projects stay private.</strong> Employers only see what you include in an application.
          </p>
        </div>
      </main>
    </Shell>
  )
}

function Admin({ go }: { go: Go }) {
  const rows = [
    ['Web Development Intern', 'Northstar Labs', 'First-time', true, '2 days ago'],
    ['Data Analysis Intern', 'Fieldnote Analytics', 'Beginner', true, '2 days ago'],
    ['Backend Development Intern', 'Orbit Systems', 'Some experience', true, '4 days ago'],
    ['Product Design Intern', 'Clearbox Studio', 'First-time', false, '8 days ago'],
    ['Operations Intern', 'Tandem Works', 'Beginner', true, 'Today'],
  ] as const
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
                {rows.map(([role, company, level, verified, checked]) => (
                  <tr key={role}>
                    <td>
                      <strong>{role}</strong>
                      <small>Paid · 3 months</small>
                    </td>
                    <td>{company}</td>
                    <td>
                      <span className="level">{level}</span>
                    </td>
                    <td>
                      {verified ? (
                        <span className="verified">
                          <Icon name="shield" size={15} /> Verified
                        </span>
                      ) : (
                        <span className="pending">
                          <Icon name="clock" size={15} /> Pending
                        </span>
                      )}
                    </td>
                    <td>{checked}</td>
                    <td className="cell-actions">
                      <button className="link-btn">Edit</button>
                      <button className="icon-btn" aria-label={`More options for ${role}`}>
                        <Icon name="more" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <footer className="table-foot">
            <span>Showing 1–5 of 48 listings</span>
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
  const go = (next: Screen) => {
    setScreen(next)
    window.scrollTo({ top: 0 })
  }
  const Current = screens[screen]
  return <Current go={go} />
}
