import { useState, type FormEvent, type ReactNode } from 'react'
import { internships } from './lib/fixtures'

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

function Icon({
  name,
  size = 20,
}: {
  name:
    | 'home'
    | 'search'
    | 'folder'
    | 'file'
    | 'user'
    | 'arrow'
    | 'pin'
    | 'clock'
    | 'check'
    | 'bell'
    | 'bookmark'
    | 'settings'
  size?: number
}) {
  const paths: Record<typeof name, ReactNode> = {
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
    arrow: (
      <>
        <path d="m9 5 7 7-7 7" />
      </>
    ),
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
    check: <path d="m5 12 4 4L19 6" />,
    bell: (
      <>
        <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    bookmark: <path d="M6 3h12v18l-6-4-6 4z" />,
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3V2.8h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" />
      </>
    ),
  }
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
      {paths[name]}
    </svg>
  )
}

function Brand() {
  return (
    <div className="brand" aria-label="InternPath">
      <span className="brand-mark">IP</span>
      <span>InternPath</span>
    </div>
  )
}

function Header({ title, onBack, action }: { title?: string; onBack?: () => void; action?: ReactNode }) {
  return (
    <header className="app-header">
      {onBack ? (
        <button className="icon-button" onClick={onBack} aria-label="Go back">
          ←
        </button>
      ) : (
        <Brand />
      )}
      {title && <h1>{title}</h1>}
      <div className="header-action">{action}</div>
    </header>
  )
}

const navItems = [
  ['home', 'Home', 'home'],
  ['search', 'Search', 'search'],
  ['projects', 'My Projects', 'folder'],
  ['tracker', 'Applications', 'file'],
  ['profile', 'Profile', 'user'],
] as const

function BottomNav({ screen, go }: { screen: Screen; go: (screen: Screen) => void }) {
  return (
    <nav className="bottom-nav" aria-label="Primary navigation">
      {navItems.map(([target, label, icon]) => (
        <button key={target} className={screen === target ? 'active' : ''} onClick={() => go(target)}>
          <Icon name={icon} size={21} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  )
}

function Page({ children, screen, go }: { children: ReactNode; screen: Screen; go: (screen: Screen) => void }) {
  return (
    <div className="phone-shell">
      <main className="phone-content">{children}</main>
      <BottomNav screen={screen} go={go} />
    </div>
  )
}

function InternshipCard({ item, onClick }: { item: (typeof internships)[number]; onClick: () => void }) {
  return (
    <article className="card internship-card">
      <div className="card-topline">
        <span className="company-box" aria-hidden="true">
          Co
        </span>
        <span className="verified">✓ Verified</span>
      </div>
      <h3>{item.title}</h3>
      <p className="company">{item.company}</p>
      <div className="meta-row">
        <span>
          <Icon name="pin" size={15} /> {item.location}
        </span>
        <span>{item.stipend}</span>
      </div>
      <div className="level-tag">Open to first-time applicants</div>
      <div className="fit-block">
        <strong>{item.fit}</strong>
        <p>{item.reason}</p>
      </div>
      <div className="card-footer">
        <span>
          <Icon name="clock" size={14} /> Last checked: {item.checked}
        </span>
        <button className="text-button" onClick={onClick}>
          View role <Icon name="arrow" size={15} />
        </button>
      </div>
    </article>
  )
}

function Home({ go }: { go: (screen: Screen) => void }) {
  return (
    <Page screen="home" go={go}>
      <Header
        action={
          <div className="header-buttons">
            <button
              className="icon-button notification-button"
              onClick={() => go('notifications')}
              aria-label="Open notifications"
            >
              <Icon name="bell" size={20} />
              <span />
            </button>
            <button className="avatar-button" onClick={() => go('profile')} aria-label="Open profile">
              P
            </button>
          </div>
        }
      />
      <section className="page-pad home-hero">
        <p className="eyebrow">MONDAY, 24 JUNE</p>
        <h1>Hi, Priya</h1>
        <p>Let’s find an internship that meets you where you are.</p>
        <button className="search-box" onClick={() => go('search')}>
          <Icon name="search" /> Search roles, skills or companies
        </button>
      </section>
      <section className="section">
        <h2>Explore by fit</h2>
        <div className="chips">
          {['Beginner-friendly', 'Remote', 'Paid', 'Web', 'Data'].map((chip, i) => (
            <button className={i === 0 ? 'chip selected' : 'chip'} key={chip} onClick={() => go('search')}>
              {chip}
            </button>
          ))}
        </div>
      </section>
      <section className="section recommended">
        <div className="section-heading">
          <div>
            <h2>Recommended for you</h2>
            <p>Based on your projects and interests</p>
          </div>
          <button className="text-button" onClick={() => go('search')}>
            See all
          </button>
        </div>
        <InternshipCard item={internships[0]} onClick={() => go('projects')} />
        <button className="primary wide" onClick={() => go('projects')}>
          Add projects to improve matches <Icon name="arrow" size={18} />
        </button>
      </section>
    </Page>
  )
}

function Projects({ go }: { go: (screen: Screen) => void }) {
  const [saved, setSaved] = useState(false)
  const submit = (event: FormEvent) => {
    event.preventDefault()
    setSaved(true)
  }
  return (
    <Page screen="projects" go={go}>
      <Header title="My Projects" onBack={() => go('home')} action={<span className="step-count">2 saved</span>} />
      <div className="page-pad">
        <div className="intro-copy">
          <p className="eyebrow">STEP 1 OF 5</p>
          <h2>Your projects count as experience.</h2>
          <p>Add coursework or personal work. We’ll identify the skills it shows.</p>
        </div>
        <form className="card project-form" onSubmit={submit}>
          <h3>Add a project</h3>
          <label>
            Project title
            <input placeholder="e.g. Campus event website" />
          </label>
          <label>
            Short description
            <textarea placeholder="What did you build, and what did you use?" rows={3} />
          </label>
          <fieldset>
            <legend>Skill tags</legend>
            <div className="chips compact">
              {['Python', 'HTML', 'Excel', '+ Add skill'].map((tag, i) => (
                <button type="button" className={i < 3 ? 'chip selected' : 'chip'} key={tag}>
                  {tag}
                </button>
              ))}
            </div>
          </fieldset>
          <button className="secondary wide" type="submit">
            {saved ? '✓ Project saved' : 'Save project'}
          </button>
        </form>
        <h2 className="list-title">Saved projects</h2>
        <div className="project-card">
          <div>
            <strong>Expense tracker</strong>
            <p>Python · Excel · Data cleaning</p>
          </div>
          <button aria-label="More options">•••</button>
        </div>
        <div className="project-card">
          <div>
            <strong>College club website</strong>
            <p>HTML · CSS · Git</p>
          </div>
          <button aria-label="More options">•••</button>
        </div>
        <section className="skills-panel">
          <p className="eyebrow">PROJECT MATCHER</p>
          <h2>Skills your projects show</h2>
          <p>We found these across your project descriptions.</p>
          <div className="skill-list">
            {['Python', 'HTML & CSS', 'Excel', 'Git', 'Data cleaning'].map((skill) => (
              <span key={skill}>✓ {skill}</span>
            ))}
          </div>
          <button className="primary wide" onClick={() => go('search')}>
            Looks right <Icon name="arrow" size={18} />
          </button>
        </section>
      </div>
    </Page>
  )
}

function SearchResults({ go }: { go: (screen: Screen) => void }) {
  return (
    <Page screen="search" go={go}>
      <Header
        title="Search"
        onBack={() => go('projects')}
        action={
          <button className="icon-button" onClick={() => go('saved')} aria-label="View saved internships">
            <Icon name="bookmark" size={19} />
          </button>
        }
      />
      <div className="page-pad">
        <button className="search-box filled">
          <Icon name="search" /> beginner web internship
        </button>
        <div className="chips compact">
          <button className="chip selected">Beginner-friendly ×</button>
          <button className="chip selected">Paid ×</button>
          <button className="chip">+ Filter</button>
        </div>
        <div className="result-count">
          <div>
            <h2>12 internships</h2>
            <p>Sorted by best fit</p>
          </div>
          <button className="sort-button">Sort: Fit ↓</button>
        </div>
        <div className="card-stack">
          {internships.map((item) => (
            <InternshipCard key={item.title} item={item} onClick={() => go('detail')} />
          ))}
        </div>
      </div>
    </Page>
  )
}

function Detail({ go }: { go: (screen: Screen) => void }) {
  return (
    <Page screen="detail" go={go}>
      <Header
        title="Internship detail"
        onBack={() => go('search')}
        action={
          <button className="icon-button" onClick={() => go('saved')} aria-label="Save role">
            <Icon name="bookmark" size={19} />
          </button>
        }
      />
      <div className="page-pad detail-page">
        <div className="company-box large" aria-hidden="true">
          Co
        </div>
        <p className="eyebrow">NORTHSTAR LABS · ✓ VERIFIED</p>
        <h1>Web Development Intern</h1>
        <p>Remote · ₹12,000 / month · 3 months</p>
        <div className="level-tag">Open to first-time applicants</div>
        <section>
          <h2>Role summary</h2>
          <p>
            Help build and test simple pages for Northstar’s learning platform. You’ll work with a small product team
            and get weekly feedback.
          </p>
        </section>
        <section className="plain-box">
          <p className="eyebrow">WHO CAN APPLY</p>
          <h2>This role is designed for beginners.</h2>
          <p>You can apply if you’ve built at least one small web project. Previous work experience is not required.</p>
        </section>
        <section>
          <div className="section-heading">
            <div>
              <h2>Essential skills</h2>
              <p>Needed to get started</p>
            </div>
            <span className="count-pill">2 of 3</span>
          </div>
          <ul className="requirement-list">
            <li>
              <span className="skill-status yes">✓</span>
              <div>
                <strong>HTML & CSS</strong>
                <p>Shown in your club website</p>
              </div>
            </li>
            <li>
              <span className="skill-status yes">✓</span>
              <div>
                <strong>Git basics</strong>
                <p>Shown in your club website</p>
              </div>
            </li>
            <li>
              <span className="skill-status no">✗</span>
              <div>
                <strong>JavaScript basics</strong>
                <p>Not found in your projects</p>
              </div>
              <button className="learn-link">Learn this →</button>
            </li>
          </ul>
        </section>
        <section>
          <h2>Learnable on the job</h2>
          <p>We don’t expect you to know these before day one.</p>
          <div className="simple-list">
            <span>○ React components</span>
            <span>○ Writing test cases</span>
            <span>○ Product teamwork</span>
          </div>
        </section>
        <section>
          <h2>Peer notes</h2>
          <p>Short notes from students and alumni</p>
          <blockquote>
            “The mentor gave clear starter tasks. Asking questions was encouraged.”
            <footer>— Ananya, former intern</footer>
          </blockquote>
          <blockquote>
            “Show one project you can explain well. They care more about how you learn.”
            <footer>— Rohan, college alumnus</footer>
          </blockquote>
        </section>
        <button className="primary wide sticky-action" onClick={() => go('checklist')}>
          Start application <Icon name="arrow" size={18} />
        </button>
      </div>
    </Page>
  )
}

function Checklist({ go }: { go: (screen: Screen) => void }) {
  const [checked, setChecked] = useState([true, true, false, false])
  const steps = [
    ['Résumé uploaded', 'priya_resume.pdf · 1 page'],
    ['Project links added', '2 project links ready'],
    ['Eligibility confirmed', 'Confirm your study year and availability'],
    ['Cover note written', 'A short note is enough — 100–150 words'],
  ]
  const toggle = (index: number) => setChecked((values) => values.map((value, i) => (i === index ? !value : value)))
  return (
    <Page screen="checklist" go={go}>
      <Header title="Application checklist" onBack={() => go('detail')} />
      <div className="page-pad checklist-page">
        <p className="eyebrow">STEP 4 OF 5</p>
        <h1>Get ready to apply</h1>
        <p>Northstar Labs · Web Development Intern</p>
        <div className="progress-line">
          <span style={{ width: `${checked.filter(Boolean).length * 25}%` }} />
        </div>
        <p className="progress-copy">{checked.filter(Boolean).length} of 4 complete</p>
        <div className="checklist">
          {steps.map(([title, description], i) => (
            <button key={title} className={`check-row ${checked[i] ? 'done' : ''}`} onClick={() => toggle(i)}>
              <span className="checkbox">{checked[i] ? '✓' : ''}</span>
              <span>
                <strong>{title}</strong>
                <small>{description}</small>
              </span>
              <span>›</span>
            </button>
          ))}
        </div>
        <a className="resource-link" href="#templates">
          <span className="doc-placeholder">A4</span>
          <span>
            <strong>Résumé starter templates</strong>
            <small>Simple, project-first templates for beginners</small>
          </span>
          <span>→</span>
        </a>
        <div className="privacy-note">
          <strong>Your information stays private.</strong>
          <p>We only share your application with this employer.</p>
        </div>
        <button className="primary wide" onClick={() => go('tracker')}>
          Submit application <Icon name="arrow" size={18} />
        </button>
      </div>
    </Page>
  )
}

function Tracker({ go }: { go: (screen: Screen) => void }) {
  const applications = [
    {
      role: 'Web Development Intern',
      company: 'Northstar Labs',
      stage: 2,
      note: 'Usually replies in 7–10 days',
      tone: 'active',
    },
    {
      role: 'Data Analysis Intern',
      company: 'Fieldnote Analytics',
      stage: 1,
      note: 'Usually replies in 5–7 days',
      tone: 'active',
    },
    {
      role: 'Product Intern',
      company: 'Clearbox Studio',
      stage: 4,
      note: 'Decision received 3 days ago',
      tone: 'rejected',
    },
  ]
  return (
    <Page screen="tracker" go={go}>
      <Header
        title="Applications"
        onBack={() => go('checklist')}
        action={<span className="step-count">3 total</span>}
      />
      <div className="page-pad">
        <div className="intro-copy">
          <p className="eyebrow">STEP 5 OF 5</p>
          <h1>Keep track without guessing.</h1>
          <p>We’ll show what changed and what you can do next.</p>
        </div>
        <div className="tracker-stats">
          <div>
            <strong>2</strong>
            <span>In progress</span>
          </div>
          <div>
            <strong>1</strong>
            <span>Decision</span>
          </div>
        </div>
        <div className="card-stack">
          {applications.map((app) => (
            <article className="card tracker-card" key={app.role}>
              <div className="card-topline">
                <span className="company-box">Co</span>
                <span className={app.tone === 'rejected' ? 'status-muted' : 'status-live'}>
                  {app.tone === 'rejected' ? 'Not selected' : 'In progress'}
                </span>
              </div>
              <h3>{app.role}</h3>
              <p>{app.company}</p>
              <div className="stage-bar">
                {['Submitted', 'Viewed', 'Shortlisted', 'Decision'].map((stage, i) => (
                  <div className={i < app.stage ? 'reached' : ''} key={stage}>
                    <i>{i < app.stage ? '✓' : i + 1}</i>
                    <span>{stage}</span>
                  </div>
                ))}
              </div>
              <p className="reply-time">
                <Icon name="clock" size={16} /> {app.note}
              </p>
              {app.tone === 'rejected' && (
                <div className="improvement-tip">
                  <strong>Improvement tip</strong>
                  <p>
                    Add a short outcome to each project, such as “used by 40 students.” It helps employers see your
                    impact.
                  </p>
                  <button className="text-button">Update projects →</button>
                </div>
              )}
            </article>
          ))}
        </div>
        <button className="primary wide" onClick={() => go('home')}>
          Find more internships
        </button>
      </div>
    </Page>
  )
}

function Saved({ go }: { go: (screen: Screen) => void }) {
  return (
    <Page screen="search" go={go}>
      <Header
        title="Saved internships"
        onBack={() => go('search')}
        action={<span className="step-count">2 saved</span>}
      />
      <div className="page-pad">
        <div className="intro-copy">
          <p className="eyebrow">YOUR SHORTLIST</p>
          <h1>Roles to come back to</h1>
          <p>We’ll let you know if a saved listing changes or closes.</p>
        </div>
        <div className="saved-summary">
          <span>
            <strong>2</strong> saved roles
          </span>
          <span>
            <strong>1</strong> strong match
          </span>
        </div>
        <div className="card-stack">
          {internships.slice(0, 2).map((item) => (
            <div className="saved-card-wrap" key={item.title}>
              <InternshipCard item={item} onClick={() => go('detail')} />
              <button className="remove-saved">Remove from saved</button>
            </div>
          ))}
        </div>
        <button className="secondary wide" onClick={() => go('search')}>
          Browse more internships
        </button>
      </div>
    </Page>
  )
}

function Notifications({ go }: { go: (screen: Screen) => void }) {
  const updates = [
    {
      time: 'Today, 10:24 AM',
      title: 'Your application was viewed',
      text: 'Northstar Labs viewed your application for Web Development Intern.',
      action: 'View application',
      target: 'tracker' as Screen,
    },
    {
      time: 'Yesterday',
      title: 'A saved role closes soon',
      text: 'Data Analysis Intern at Fieldnote Analytics closes in 3 days.',
      action: 'View role',
      target: 'detail' as Screen,
    },
    {
      time: 'Monday',
      title: 'New beginner roles added',
      text: '5 new paid internships match your Web and Data interests.',
      action: 'See matches',
      target: 'search' as Screen,
    },
  ]
  return (
    <Page screen="home" go={go}>
      <Header
        title="Notifications"
        onBack={() => go('home')}
        action={<button className="text-button">Mark read</button>}
      />
      <div className="page-pad notifications-page">
        <div className="notice-settings">
          <Icon name="bell" size={21} />
          <div>
            <strong>Application updates are on</strong>
            <p>We’ll only send useful progress and deadline alerts.</p>
          </div>
        </div>
        <div className="notification-list">
          {updates.map((item, index) => (
            <article className={`notification-card ${index < 2 ? 'unread' : ''}`} key={item.title}>
              <div className="notification-dot" />
              <div>
                <span className="notification-time">{item.time}</span>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
                <button className="text-button" onClick={() => go(item.target)}>
                  {item.action} →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Page>
  )
}

function Profile({ go }: { go: (screen: Screen) => void }) {
  const menu = [
    { icon: 'folder' as const, title: 'My projects', detail: '2 projects · 5 skills', target: 'projects' as Screen },
    { icon: 'bookmark' as const, title: 'Saved internships', detail: '2 saved roles', target: 'saved' as Screen },
    {
      icon: 'file' as const,
      title: 'My applications',
      detail: '2 in progress · 1 decision',
      target: 'tracker' as Screen,
    },
    { icon: 'bell' as const, title: 'Notifications', detail: '2 unread updates', target: 'notifications' as Screen },
    {
      icon: 'settings' as const,
      title: 'Settings & privacy',
      detail: 'Preferences and account',
      target: 'settings' as Screen,
    },
  ]
  return (
    <Page screen="profile" go={go}>
      <Header
        title="Profile"
        action={
          <button className="icon-button" onClick={() => go('settings')} aria-label="Open settings">
            <Icon name="settings" size={20} />
          </button>
        }
      />
      <div className="profile-hero">
        <div className="profile-avatar">PS</div>
        <div>
          <h1>Priya Sharma</h1>
          <p>B.Tech Computer Science · Year 2</p>
          <span>Profile 75% complete</span>
        </div>
      </div>
      <div className="page-pad profile-page">
        <section className="profile-skill-card">
          <div>
            <p className="eyebrow">YOUR SKILL PROFILE</p>
            <h2>5 skills from 2 projects</h2>
          </div>
          <button className="text-button" onClick={() => go('projects')}>
            Edit
          </button>
          <div className="skill-list">
            {['Python', 'HTML & CSS', 'Excel', 'Git', 'Data cleaning'].map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>
        <nav className="profile-menu" aria-label="Profile options">
          {menu.map((item) => (
            <button key={item.title} onClick={() => go(item.target)}>
              <span className="menu-icon">
                <Icon name={item.icon} size={20} />
              </span>
              <span>
                <strong>{item.title}</strong>
                <small>{item.detail}</small>
              </span>
              <span>›</span>
            </button>
          ))}
        </nav>
        <button className="placement-link" onClick={() => go('admin')}>
          Placement cell admin preview <span>→</span>
        </button>
      </div>
    </Page>
  )
}

function Settings({ go }: { go: (screen: Screen) => void }) {
  const [preferences, setPreferences] = useState({ application: true, deadlines: true, recommendations: false })
  const toggle = (key: keyof typeof preferences) => setPreferences((values) => ({ ...values, [key]: !values[key] }))
  return (
    <Page screen="profile" go={go}>
      <Header title="Settings & privacy" onBack={() => go('profile')} />
      <div className="page-pad settings-page">
        <section>
          <p className="settings-label">NOTIFICATIONS</p>
          <div className="settings-card">
            {[
              ['application', 'Application updates', 'Status changes and employer activity'],
              ['deadlines', 'Deadline reminders', 'Alerts for saved roles closing soon'],
              ['recommendations', 'Weekly recommendations', 'A short digest of new matching roles'],
            ].map(([key, title, detail]) => (
              <div className="setting-row" key={key}>
                <div>
                  <strong>{title}</strong>
                  <p>{detail}</p>
                </div>
                <button
                  className={`toggle ${preferences[key as keyof typeof preferences] ? 'on' : ''}`}
                  onClick={() => toggle(key as keyof typeof preferences)}
                  aria-label={`Toggle ${title}`}
                >
                  <span />
                </button>
              </div>
            ))}
          </div>
        </section>
        <section>
          <p className="settings-label">JOB PREFERENCES</p>
          <div className="settings-card link-settings">
            <button>
              <span>
                <strong>Role interests</strong>
                <small>Web, Data</small>
              </span>
              <span>›</span>
            </button>
            <button>
              <span>
                <strong>Work preference</strong>
                <small>Remote or hybrid</small>
              </span>
              <span>›</span>
            </button>
            <button>
              <span>
                <strong>Minimum stipend</strong>
                <small>₹8,000 / month</small>
              </span>
              <span>›</span>
            </button>
          </div>
        </section>
        <section>
          <p className="settings-label">PRIVACY & ACCOUNT</p>
          <div className="settings-card link-settings">
            <button>
              <span>
                <strong>Data and privacy</strong>
                <small>See what InternPath stores</small>
              </span>
              <span>›</span>
            </button>
            <button>
              <span>
                <strong>Help and accessibility</strong>
                <small>Get support or report a problem</small>
              </span>
              <span>›</span>
            </button>
            <button>
              <span>
                <strong>Sign out</strong>
              </span>
              <span>›</span>
            </button>
          </div>
        </section>
        <div className="privacy-note">
          <strong>Your projects stay private.</strong>
          <p>Employers only see information you include in an application.</p>
        </div>
      </div>
    </Page>
  )
}

function Admin({ go }: { go: (screen: Screen) => void }) {
  const rows = [
    ['Web Development Intern', 'Northstar Labs', 'First-time', 'Yes', '2 days ago'],
    ['Data Analysis Intern', 'Fieldnote Analytics', 'Beginner', 'Yes', '2 days ago'],
    ['Backend Development Intern', 'Orbit Systems', 'Some experience', 'Yes', '4 days ago'],
    ['Product Design Intern', 'Clearbox Studio', 'First-time', 'No', '8 days ago'],
    ['Operations Intern', 'Tandem Works', 'Beginner', 'Yes', 'Today'],
  ]
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Brand />
        <nav>
          <button className="active">▦ Listings</button>
          <button>◎ Students</button>
          <button>□ Applications</button>
          <button>◇ Reports</button>
        </nav>
        <div className="admin-profile">
          <span className="avatar-button">PC</span>
          <div>
            <strong>Placement Cell</strong>
            <small>Admin account</small>
          </div>
        </div>
      </aside>
      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <p className="eyebrow">PLACEMENT CELL ADMIN</p>
            <h1>Internship listings</h1>
            <p>Review, verify and maintain beginner-friendly opportunities.</p>
          </div>
          <div className="admin-actions">
            <button className="secondary" onClick={() => go('home')}>
              Open student app
            </button>
            <button className="primary">+ Add listing</button>
          </div>
        </header>
        <section className="stats-grid">
          <div>
            <span>Listings live</span>
            <strong>48</strong>
            <small>↑ 6 this month</small>
          </div>
          <div>
            <span>Students active</span>
            <strong>326</strong>
            <small>72 active today</small>
          </div>
          <div>
            <span>Applications this week</span>
            <strong>84</strong>
            <small>↑ 12% from last week</small>
          </div>
        </section>
        <section className="admin-table-card">
          <div className="table-tools">
            <div>
              <h2>All listings</h2>
              <p>48 total · 4 need review</p>
            </div>
            <div>
              <button className="search-box">
                <Icon name="search" size={18} /> Search listings
              </button>
              <button className="secondary">Filter</button>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  {['Role', 'Company', 'Level', 'Verified', 'Last checked', 'Actions'].map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row[0]}>
                    <td>
                      <strong>{row[0]}</strong>
                      <small>Paid · 3 months</small>
                    </td>
                    <td>{row[1]}</td>
                    <td>
                      <span className="level-tag">{row[2]}</span>
                    </td>
                    <td>
                      <span className={row[3] === 'Yes' ? 'verified' : 'status-muted'}>
                        {row[3] === 'Yes' ? '✓ Verified' : '○ Pending'}
                      </span>
                    </td>
                    <td>{row[4]}</td>
                    <td>
                      <button className="text-button">Edit</button>
                      <button className="more-button">•••</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <footer className="table-footer">
            <span>Showing 1–5 of 48 listings</span>
            <div>
              <button disabled>← Previous</button>
              <button>Next →</button>
            </div>
          </footer>
        </section>
      </main>
    </div>
  )
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const go = (next: Screen) => {
    setScreen(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  if (screen === 'admin') return <Admin go={go} />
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
  }
  const Current = screens[screen]
  return <Current go={go} />
}
