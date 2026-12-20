import { useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import './Projects.css'

const FILTERS = ['All', 'Desktop', 'Systems', 'Web', 'Tooling']

const PROJECTS = [
  {
    id: 'cpgen-studio',
    title: 'CPGen Studio',
    category: 'Desktop',
    domain: 'Tauri app',
    status: '0.3.0-alpha.1',
    summary:
      'Desktop app for visually building test case generation schemas for competitive programming problems, then running them against a solution to generate test files. Built for problem setters who want an alternative to hand-writing generator scripts.',
    details: [
      { label: 'Architecture', value: 'TypeScript UI paired with a Rust Tauri backend' },
      { label: 'Workflow', value: 'Visual block schema builder that executes against a reference solution' },
      { label: 'License', value: 'PolyForm Noncommercial 1.0.0' },
    ],
    tech: ['Tauri', 'TypeScript', 'Rust', 'CSS'],
    repoUrl: 'https://github.com/odetteSpessiva/cpgen-studio',
  },
  {
    id: 'sysinfo',
    title: 'sysinfo',
    category: 'Desktop',
    domain: 'Windows GUI',
    summary:
      'Lightweight system info fetch tool for Windows inspired by fastfetch and neofetch. Built with .NET 10 and WinUI 3 with a Mica backdrop, pairing a customizable side image or GIF with live hardware stats.',
    details: [
      { label: 'Modules', value: 'OS, kernel, uptime, CPU, GPU, RAM, swap, disk, and local IP' },
      { label: 'Customization', value: 'Hot-reloading config.jsonc for modules, labels, and hex colors' },
      { label: 'Media', value: 'Ships with a default animation or accepts local paths and URLs' },
    ],
    tech: ['C#', '.NET 10', 'WinUI 3', 'JSONC'],
    repoUrl: 'https://github.com/odetteSpessiva/sysinfo',
  },
  {
    id: 'cpgen',
    title: 'CPGen',
    category: 'Systems',
    domain: 'Compiler / DSL',
    summary:
      'An indentation-based domain-specific language that compiles directly into Python ASTs for generating structured competitive programming test cases. Ships with a bundled VS Code TextMate grammar and black-box integration tests.',
    details: [
      { label: 'Pipeline', value: 'lexer.py (INDENT/DEDENT stack), parser.py (Pratt parsing), ast.unparse()' },
      { label: 'Safety', value: 'Hygiene-aware _u_ variable prefixing and inline semantic scoping' },
      { label: 'Editor', value: 'Custom VS Code TextMate grammar for syntax highlighting' },
    ],
    tech: ['Python', 'AST', 'DSL', 'VS Code Grammar'],
    repoUrl: 'https://github.com/odetteSpessiva/CPGen',
  },
  {
    id: 'istar',
    title: 'Istar',
    category: 'Web',
    domain: 'Django app',
    summary:
      'Django web application combining a low-friction anonymous social feed (asynchronous voting and bookmarks) with a timetable processing engine (tkb) that parses scheduling data for Chuyên Hà Tĩnh High School.',
    details: [
      { label: 'Social feed', value: 'Anonymous posting, async voting, and user bookmarks' },
      { label: 'Timetable', value: 'tkb engine parses school scheduling data into structured views' },
      { label: 'Stack', value: 'Django backend with HTML, JavaScript, and CSS templates' },
    ],
    tech: ['Django', 'Python', 'JavaScript', 'HTML / CSS'],
    repoUrl: 'https://github.com/odetteSpessiva/Istar',
  },
  {
    id: 'chtoj',
    title: 'CHTOJ Online Judge',
    category: 'Web',
    domain: 'DMOJ fork',
    summary:
      'Fork of DMOJ powering Chuyên Hà Tĩnh’s official online judge and programming contests at oj.thptchuyenhatinh.edu.vn.',
    details: [
      { label: 'Upstream', value: 'Customized fork of DMOJ / online-judge (AGPLv3)' },
      { label: 'Purpose', value: 'Hosts school contests and problem archives' },
      { label: 'Stack', value: 'Python/Django core with HTML, SCSS, and JavaScript frontend' },
    ],
    tech: ['Python', 'DMOJ', 'SCSS', 'JavaScript'],
    repoUrl: 'https://github.com/odetteSpessiva/oj',
    liveUrl: 'https://oj.thptchuyenhatinh.edu.vn',
  },
  {
    id: 'ht-score-scraper',
    title: 'ht-score-scraper',
    category: 'Tooling',
    domain: 'Automation',
    summary:
      'Multithreaded Python tool to look up and extract student exam results from the Hà Tĩnh Department of Education portal (hatinh.edu.vn), using local OCR CAPTCHA recognition and Excel-based auto-resume.',
    details: [
      { label: 'OCR', value: 'Local ddddocr integration handles portal verification images' },
      { label: 'Concurrency', value: 'Thread pool (default 5 workers) with synchronized OCR access' },
      { label: 'Resuming', value: 'Checks existing Excel output before querying missing IDs' },
    ],
    tech: ['Python', 'ddddocr', 'Threading', 'Excel'],
    repoUrl: 'https://github.com/odetteSpessiva/ht-score-scraper',
  },
  {
    id: 'cli-snake',
    title: 'cli-snake-in-rust',
    category: 'Systems',
    domain: 'Terminal game',
    summary:
      'Compact Snake game running directly in the terminal, written in pure Rust with Cargo.',
    details: [
      { label: 'Language', value: '100% Rust project managed with Cargo' },
      { label: 'Runtime', value: 'Runs directly inside the terminal without a GUI dependency' },
      { label: 'Scope', value: 'Small standalone systems-language practice project' },
    ],
    tech: ['Rust', 'Cargo', 'CLI'],
    repoUrl: 'https://github.com/odetteSpessiva/cli-snake-in-rust',
  },
]

function ProjectGlyph({ id }) {
  switch (id) {
    case 'cpgen-studio':
      return (
        <svg viewBox="0 0 420 112" className="inspector__diagram" fill="none" aria-hidden="true">
          <rect x="28" y="20" width="118" height="22" rx="3" fill="var(--ink-void)" stroke="var(--ink-rule-strong)" />
          <text x="87" y="34.5" textAnchor="middle" fill="var(--paper-soft)" fontSize="9.2" fontFamily="JetBrains Mono, monospace">scalar block</text>
          <rect x="28" y="47" width="118" height="22" rx="3" fill="var(--crimson-tint)" stroke="var(--crimson)" />
          <text x="87" y="61.5" textAnchor="middle" fill="var(--paper)" fontSize="9.2" fontFamily="JetBrains Mono, monospace">array block</text>
          <rect x="28" y="74" width="118" height="22" rx="3" fill="var(--ink-void)" stroke="var(--ink-rule-strong)" />
          <text x="87" y="88.5" textAnchor="middle" fill="var(--paper-muted)" fontSize="9.2" fontFamily="JetBrains Mono, monospace">solution binary</text>
          <path d="M146 58H188M274 58H306" stroke="var(--crimson-text)" strokeWidth="1.25" strokeDasharray="3 3" />
          <rect x="188" y="36" width="86" height="44" rx="4" fill="var(--crimson-tint)" stroke="var(--crimson)" />
          <text x="231" y="55" textAnchor="middle" fill="var(--paper)" fontSize="10" fontFamily="JetBrains Mono, monospace">Tauri</text>
          <text x="231" y="69" textAnchor="middle" fill="var(--crimson-text)" fontSize="8.8" fontFamily="JetBrains Mono, monospace">Rust runner</text>
          <rect x="306" y="24" width="88" height="68" rx="4" fill="var(--ink-void)" stroke="var(--ink-rule-strong)" />
          <text x="350" y="46" textAnchor="middle" fill="var(--paper-muted)" fontSize="9" fontFamily="JetBrains Mono, monospace">01.in / .out</text>
          <text x="350" y="62" textAnchor="middle" fill="var(--paper-muted)" fontSize="9" fontFamily="JetBrains Mono, monospace">02.in / .out</text>
          <text x="350" y="78" textAnchor="middle" fill="var(--paper-soft)" fontSize="9" fontFamily="JetBrains Mono, monospace">03.in / .out</text>
        </svg>
      )
    case 'sysinfo':
      return (
        <svg viewBox="0 0 420 112" className="inspector__diagram" fill="none" aria-hidden="true">
          <rect x="28" y="16" width="364" height="80" rx="5" fill="var(--ink-void)" stroke="var(--ink-rule-strong)" />
          <rect x="42" y="28" width="84" height="56" rx="4" fill="var(--crimson-tint)" stroke="var(--crimson-line)" />
          <text x="84" y="60" textAnchor="middle" fill="var(--paper-soft)" fontSize="9.2" fontFamily="JetBrains Mono, monospace">GIF / img</text>
          <text x="148" y="42" fill="var(--crimson-text)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">OS</text>
          <text x="196" y="42" fill="var(--paper-soft)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Windows 11</text>
          <text x="148" y="59" fill="var(--crimson-text)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">CPU</text>
          <text x="196" y="59" fill="var(--paper-soft)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">live usage</text>
          <text x="148" y="76" fill="var(--crimson-text)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">RAM</text>
          <text x="196" y="76" fill="var(--paper-soft)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">hot-reload jsonc</text>
          <text x="376" y="76" textAnchor="end" fill="var(--paper-muted)" fontSize="8.8" fontFamily="JetBrains Mono, monospace">Mica / WinUI 3</text>
        </svg>
      )
    case 'cpgen':
      return (
        <svg viewBox="0 0 420 112" className="inspector__diagram" fill="none" aria-hidden="true">
          {/* Straight box-edge horizontal connectors */}
          <path d="M74 56H94M326 56H346" stroke="var(--ink-rule-strong)" strokeWidth="1.25" />
          {/* Exact edge-to-edge split around AST (cy=30) / _u_ SCOPE (cy=84) */}
          <path d="M158 56H168V30H178M168 56V84H178" stroke="var(--crimson-line)" strokeWidth="1.25" />
          <path d="M242 30H252V56H262M242 84H252V56" stroke="var(--crimson-line)" strokeWidth="1.25" />
          {[
            { x: 10, y: 42, label: 'LEX' },
            { x: 94, y: 42, label: 'PARSE' },
            { x: 178, y: 16, label: 'AST' },
            { x: 178, y: 70, label: '_u_ SCOPE' },
            { x: 262, y: 42, label: 'UNPARSE' },
            { x: 346, y: 42, label: '.PY' },
          ].map((n) => (
            <g key={n.label}>
              <rect
                x={n.x}
                y={n.y}
                width="64"
                height="28"
                rx="4"
                fill={n.label === 'AST' ? 'var(--crimson-tint)' : 'var(--ink-void)'}
                stroke={n.label === 'AST' ? 'var(--crimson)' : 'var(--ink-rule-strong)'}
              />
              <text
                x={n.x + 32}
                y={n.y + 17.5}
                textAnchor="middle"
                fill={n.label === 'AST' ? 'var(--paper)' : 'var(--paper-muted)'}
                fontSize="8.8"
                fontFamily="JetBrains Mono, monospace"
              >
                {n.label}
              </text>
            </g>
          ))}
        </svg>
      )
    case 'istar':
      return (
        <svg viewBox="0 0 420 112" className="inspector__diagram" fill="none" aria-hidden="true">
          <rect x="28" y="22" width="168" height="68" rx="4" fill="var(--ink-void)" stroke="var(--ink-rule-strong)" />
          <text x="112" y="49" textAnchor="middle" fill="var(--paper)" fontSize="10" fontFamily="JetBrains Mono, monospace">Anonymous feed</text>
          <text x="112" y="67" textAnchor="middle" fill="var(--paper-muted)" fontSize="9" fontFamily="JetBrains Mono, monospace">votes / bookmarks</text>
          <path d="M196 56H224" stroke="var(--crimson-text)" strokeWidth="1.25" strokeDasharray="3 3" />
          <rect x="224" y="22" width="168" height="68" rx="4" fill="var(--crimson-tint)" stroke="var(--crimson)" />
          <text x="308" y="49" textAnchor="middle" fill="var(--paper)" fontSize="10" fontFamily="JetBrains Mono, monospace">tkb parser</text>
          <text x="308" y="67" textAnchor="middle" fill="var(--crimson-text)" fontSize="9" fontFamily="JetBrains Mono, monospace">school timetable</text>
        </svg>
      )
    case 'chtoj':
      return (
        <svg viewBox="0 0 420 112" className="inspector__diagram" fill="none" aria-hidden="true">
          <rect x="28" y="24" width="104" height="64" rx="4" fill="var(--ink-void)" stroke="var(--ink-rule-strong)" />
          <text x="80" y="52" textAnchor="middle" fill="var(--paper)" fontSize="10" fontFamily="JetBrains Mono, monospace">DMOJ</text>
          <text x="80" y="68" textAnchor="middle" fill="var(--paper-muted)" fontSize="8.8" fontFamily="JetBrains Mono, monospace">upstream</text>
          <path d="M132 56H160M260 56H288" stroke="var(--crimson-text)" strokeWidth="1.25" strokeDasharray="3 3" />
          <rect x="160" y="24" width="100" height="64" rx="4" fill="var(--crimson-tint)" stroke="var(--crimson)" />
          <text x="210" y="52" textAnchor="middle" fill="var(--paper)" fontSize="10" fontFamily="JetBrains Mono, monospace">CHTOJ</text>
          <text x="210" y="68" textAnchor="middle" fill="var(--crimson-text)" fontSize="8.8" fontFamily="JetBrains Mono, monospace">school fork</text>
          <rect x="288" y="24" width="104" height="64" rx="4" fill="var(--ink-void)" stroke="var(--ink-rule-strong)" />
          <text x="340" y="52" textAnchor="middle" fill="var(--paper)" fontSize="10" fontFamily="JetBrains Mono, monospace">Contests</text>
          <text x="340" y="68" textAnchor="middle" fill="var(--paper-muted)" fontSize="8.8" fontFamily="JetBrains Mono, monospace">live judge</text>
        </svg>
      )
    case 'ht-score-scraper':
      return (
        <svg viewBox="0 0 420 112" className="inspector__diagram" fill="none" aria-hidden="true">
          <path d="M110 56H158M256 56H304" stroke="var(--crimson-line)" strokeWidth="1.25" />
          <rect x="24" y="34" width="86" height="44" rx="4" fill="var(--ink-void)" stroke="var(--ink-rule-strong)" />
          <text x="67" y="54" textAnchor="middle" fill="var(--paper-soft)" fontSize="9.2" fontFamily="JetBrains Mono, monospace">5 workers</text>
          <text x="67" y="68" textAnchor="middle" fill="var(--paper-muted)" fontSize="8.4" fontFamily="JetBrains Mono, monospace">thread pool</text>
          <rect x="158" y="34" width="98" height="44" rx="4" fill="var(--crimson-tint)" stroke="var(--crimson)" />
          <text x="207" y="54" textAnchor="middle" fill="var(--paper)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">ddddocr</text>
          <text x="207" y="68" textAnchor="middle" fill="var(--crimson-text)" fontSize="8.4" fontFamily="JetBrains Mono, monospace">local captcha</text>
          <rect x="304" y="34" width="92" height="44" rx="4" fill="var(--ink-void)" stroke="var(--ink-rule-strong)" />
          <text x="350" y="54" textAnchor="middle" fill="var(--paper-soft)" fontSize="9.2" fontFamily="JetBrains Mono, monospace">Excel</text>
          <text x="350" y="68" textAnchor="middle" fill="var(--paper-muted)" fontSize="8.4" fontFamily="JetBrains Mono, monospace">auto-resume</text>
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 420 112" className="inspector__diagram" fill="none" aria-hidden="true">
          <rect x="64" y="18" width="292" height="76" rx="4" fill="var(--ink-void)" stroke="var(--ink-rule-strong)" />
          <rect x="128" y="50" width="16" height="14" rx="2" fill="var(--ink-rule-strong)" />
          <rect x="148" y="50" width="16" height="14" rx="2" fill="#5e4c58" />
          <rect x="168" y="50" width="16" height="14" rx="2" fill="#7c6874" />
          <rect x="188" y="50" width="16" height="14" rx="2" fill="var(--paper-muted)" />
          <rect x="208" y="50" width="16" height="14" rx="2" fill="var(--paper-soft)" />
          <circle cx="288" cy="57" r="6" fill="var(--crimson)" />
          <text x="80" y="36" fill="var(--paper-muted)" fontSize="9" fontFamily="JetBrains Mono, monospace">$ cargo run</text>
        </svg>
      )
  }
}

function ProjectLinks({ project }) {
  return (
    <div className="inspector__links">
      <a
        className="inspector__link"
        href={project.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>Source on GitHub</span>
        <ArrowUpRight size={15} strokeWidth={1.8} />
      </a>
      {project.liveUrl && (
        <a
          className="inspector__link inspector__link--secondary"
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>Live site</span>
          <ArrowUpRight size={15} strokeWidth={1.8} />
        </a>
      )}
    </div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [selectedId, setSelectedId] = useState(PROJECTS[0].id)

  const filtered =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter)

  const activeProject =
    filtered.find((project) => project.id === selectedId) ?? filtered[0]

  const handleFilterChange = (nextFilter) => {
    setFilter(nextFilter)
    const nextList =
      nextFilter === 'All'
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === nextFilter)
    if (!nextList.some((p) => p.id === selectedId)) {
      setSelectedId(nextList[0].id)
    }
  }

  return (
    <section id="projects" className="band projects">
      <div className="container">
        <div className="projects__header">
          <div>
            <h2 className="band-heading">Selected work</h2>
            <p className="band-lead projects__lead">
              Recent repositories from{' '}
              <a
                className="projects__inline-link"
                href="https://github.com/odetteSpessiva"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/odetteSpessiva
              </a>
              .
            </p>
          </div>

          <div className="projects__filters" role="tablist" aria-label="Filter projects by discipline">
            {FILTERS.map((label) => {
              const active = filter === label
              return (
                <button
                  key={label}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`filter-btn ${active ? 'filter-btn--active' : ''}`}
                  onClick={() => handleFilterChange(label)}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="projects__workspace">
          {/* Project ledger (also acts as inline accordion on mobile) */}
          <ul className="ledger" aria-label="Project list">
            {filtered.map((project) => {
              const isSelected = project.id === activeProject.id
              return (
                <li key={project.id} className="ledger__item">
                  <button
                    type="button"
                    className={`ledger__row ${isSelected ? 'ledger__row--active' : ''}`}
                    onClick={() => setSelectedId(project.id)}
                    aria-expanded={isSelected}
                  >
                    <div className="ledger__row-main">
                      <span className="ledger__title">{project.title}</span>
                      <span className="ledger__domain">{project.domain}</span>
                    </div>
                    <ChevronDown
                      size={17}
                      strokeWidth={1.75}
                      className={`ledger__chevron ${isSelected ? 'ledger__chevron--open' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  {isSelected && (
                    <div className="ledger__mobile-detail">
                      <ProjectGlyph id={project.id} />
                      <p className="inspector__summary">{project.summary}</p>
                      <dl className="inspector__specs">
                        {project.details.map(({ label, value }) => (
                          <div key={label} className="inspector__spec-row">
                            <dt>{label}</dt>
                            <dd>{value}</dd>
                          </div>
                        ))}
                      </dl>
                      <ul className="inspector__tech" aria-label="Technologies used">
                        {project.tech.map((item) => (
                          <li key={item} className="inspector__chip">
                            {item}
                          </li>
                        ))}
                      </ul>
                      <ProjectLinks project={project} />
                    </div>
                  )}
                </li>
              )
            })}
          </ul>

          {/* Desktop split-pane detail inspector */}
          <article className="inspector" aria-live="polite">
            <div className="inspector__top">
              <div>
                <p className="inspector__domain">
                  {activeProject.domain}
                  {activeProject.status ? ` (${activeProject.status})` : ''}
                </p>
                <h3 className="inspector__title">{activeProject.title}</h3>
              </div>
              <span className="inspector__category">{activeProject.category}</span>
            </div>

            <ProjectGlyph id={activeProject.id} />

            <p className="inspector__summary">{activeProject.summary}</p>

            <dl className="inspector__specs">
              {activeProject.details.map(({ label, value }) => (
                <div key={label} className="inspector__spec-row">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <div className="inspector__footer">
              <ul className="inspector__tech" aria-label="Technologies used">
                {activeProject.tech.map((item) => (
                  <li key={item} className="inspector__chip">
                    {item}
                  </li>
                ))}
              </ul>
              <ProjectLinks project={activeProject} />
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
