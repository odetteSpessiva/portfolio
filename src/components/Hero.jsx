import { useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import './Hero.css'

const MODES = [
  {
    id: 'cpgen',
    label: 'CPGen DSL',
    artifact: 'script.cpgen',
    caption: 'Indentation-based DSL compiled via lexer, Pratt parser, and ast.unparse() into runnable Python.',
    meta: 'Python / AST / VS Code',
  },
  {
    id: 'desktop',
    label: 'Desktop',
    artifact: 'cpgen-studio',
    caption: 'Visual block schema builder for competitive programming test generation, packaged as a Tauri app.',
    meta: 'Tauri / TypeScript / Rust',
  },
  {
    id: 'sysinfo',
    label: 'sysinfo',
    artifact: 'config.jsonc',
    caption: 'Fastfetch-inspired Windows GUI built with .NET 10, WinUI 3 Mica backdrop, and hot-reload config.',
    meta: 'C# / .NET 10 / WinUI 3',
  },
]

function CpgenSchematic() {
  return (
    <div className="schematic__body">
      <svg
        className="schematic__svg"
        viewBox="0 0 380 184"
        fill="none"
        role="img"
        aria-label="CPGen compiler pipeline from lexer.py to parser.py to Python AST and ast.unparse()"
      >
        {/* Horizontal stage connectors (exact box edges) */}
        <path d="M112 48H142M238 48H268" stroke="var(--ink-rule-strong)" strokeWidth="1.25" />

        {/* Vertical parent-to-child connectors (exact box centers: 64, 190, 316) */}
        <path d="M64 64V100" stroke="var(--ink-rule-strong)" strokeWidth="1.25" />
        <path d="M190 64V100" stroke="var(--crimson-line)" strokeWidth="1.25" />
        <path d="M316 64V100" stroke="var(--crimson-line)" strokeWidth="1.25" />

        {/* Row 1: main compiler stages (x: 16..112, 142..238, 268..364; w: 96) */}
        <rect x="16" y="32" width="96" height="32" rx="4" fill="var(--ink-elevated)" stroke="var(--ink-rule-strong)" />
        <text x="64" y="51.5" textAnchor="middle" fill="var(--paper-soft)" fontSize="10" fontFamily="JetBrains Mono, monospace">lexer.py</text>

        <rect x="142" y="32" width="96" height="32" rx="4" fill="var(--crimson-tint)" stroke="var(--crimson)" />
        <text x="190" y="51.5" textAnchor="middle" fill="var(--paper)" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">parser.py</text>

        <rect x="268" y="32" width="96" height="32" rx="4" fill="var(--ink-elevated)" stroke="var(--ink-rule-strong)" />
        <text x="316" y="51.5" textAnchor="middle" fill="var(--paper-soft)" fontSize="10" fontFamily="JetBrains Mono, monospace">Python AST</text>

        {/* Row 2: direct output/responsibility aligned squarely beneath each parent */}
        <rect x="16" y="100" width="96" height="28" rx="4" fill="var(--ink-surface)" stroke="var(--ink-rule-strong)" />
        <text x="64" y="117.5" textAnchor="middle" fill="var(--paper-muted)" fontSize="8.8" fontFamily="JetBrains Mono, monospace">INDENT/DEDENT</text>

        <rect x="142" y="100" width="96" height="28" rx="4" fill="var(--ink-surface)" stroke="var(--ink-rule-strong)" />
        <text x="190" y="117.5" textAnchor="middle" fill="var(--paper-muted)" fontSize="8.8" fontFamily="JetBrains Mono, monospace">_u_ hygiene</text>

        <rect x="268" y="100" width="96" height="28" rx="4" fill="var(--crimson-tint)" stroke="var(--crimson-line)" />
        <text x="316" y="117.5" textAnchor="middle" fill="var(--crimson-text)" fontSize="8.8" fontFamily="JetBrains Mono, monospace">unparse → .py</text>

        <text x="190" y="160" textAnchor="middle" fill="var(--paper-muted)" fontSize="9.3" fontFamily="JetBrains Mono, monospace">
          recursive-descent + Pratt expression parsing
        </text>
      </svg>
      <div className="schematic__code" aria-hidden="true">
        <code>
          <span className="tok-n">nodes</span>: <span className="tok-k">int from</span> [2..500]
          {'\n'}
          <span className="tok-n">low</span>:   <span className="tok-k">int from</span> [1..nodes*2]
          {'\n'}
          <span className="tok-c">@println(nodes, low)</span>
        </code>
      </div>
    </div>
  )
}

function DesktopSchematic() {
  return (
    <div className="schematic__body">
      <svg
        className="schematic__svg"
        viewBox="0 0 380 184"
        fill="none"
        role="img"
        aria-label="CPGen Studio architecture showing visual schema blocks flowing into Tauri Rust runner to output test files"
      >
        {/* Window chrome */}
        <rect x="20" y="18" width="340" height="148" rx="6" fill="var(--ink-surface)" stroke="var(--ink-rule-strong)" strokeWidth="1.25" />
        <line x1="20" y1="42" x2="360" y2="42" stroke="var(--ink-rule)" />
        <circle cx="36" cy="30" r="3" fill="var(--ink-rule-strong)" />
        <circle cx="48" cy="30" r="3" fill="var(--ink-rule-strong)" />
        <circle cx="60" cy="30" r="3" fill="var(--crimson)" />
        <text x="190" y="33.5" textAnchor="middle" fill="var(--paper-muted)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">CPGen Studio 0.3.0-alpha.1</text>

        {/* Left schema blocks */}
        <rect x="38" y="60" width="124" height="24" rx="3" fill="var(--ink-elevated)" stroke="var(--ink-rule-strong)" />
        <text x="100" y="75.5" textAnchor="middle" fill="var(--paper-soft)" fontSize="9.2" fontFamily="JetBrains Mono, monospace">n = int(1..10^5)</text>

        <rect x="38" y="92" width="124" height="24" rx="3" fill="var(--crimson-tint)" stroke="var(--crimson)" />
        <text x="100" y="107.5" textAnchor="middle" fill="var(--paper)" fontSize="9.2" fontFamily="JetBrains Mono, monospace">array(n) of int</text>

        <rect x="38" y="124" width="124" height="24" rx="3" fill="var(--ink-elevated)" stroke="var(--ink-rule-strong)" />
        <text x="100" y="139.5" textAnchor="middle" fill="var(--paper-muted)" fontSize="9.2" fontFamily="JetBrains Mono, monospace">run solution</text>

        {/* Connector */}
        <path d="M162 104H208" stroke="var(--crimson-text)" strokeWidth="1.25" strokeDasharray="3 3" />

        {/* Right runner / output */}
        <rect x="208" y="60" width="134" height="88" rx="4" fill="var(--ink-void)" stroke="var(--ink-rule-strong)" />
        <text x="275" y="79" textAnchor="middle" fill="var(--crimson-text)" fontSize="9.2" fontFamily="JetBrains Mono, monospace">Tauri / Rust runner</text>
        <line x1="222" y1="88" x2="328" y2="88" stroke="var(--ink-rule)" />
        <text x="224" y="105" fill="var(--paper-muted)" fontSize="9" fontFamily="JetBrains Mono, monospace">01.in  /  01.out</text>
        <text x="224" y="121" fill="var(--paper-muted)" fontSize="9" fontFamily="JetBrains Mono, monospace">02.in  /  02.out</text>
        <text x="224" y="137" fill="var(--paper-soft)" fontSize="9" fontFamily="JetBrains Mono, monospace">03.in  /  03.out</text>
      </svg>
      <div className="schematic__code" aria-hidden="true">
        <code>
          <span className="tok-k">stack</span>  TypeScript frontend + Rust backend
          {'\n'}
          <span className="tok-k">goal</span>   visual schema to test files
          {'\n'}
          <span className="tok-c">// github.com/odetteSpessiva/cpgen-studio</span>
        </code>
      </div>
    </div>
  )
}

function SysinfoSchematic() {
  return (
    <div className="schematic__body">
      <svg
        className="schematic__svg"
        viewBox="0 0 380 184"
        fill="none"
        role="img"
        aria-label="sysinfo Windows GUI layout with side image panel and live system spec modules"
      >
        <rect x="20" y="18" width="340" height="148" rx="6" fill="var(--ink-surface)" stroke="var(--ink-rule-strong)" strokeWidth="1.25" />

        {/* Left image/GIF slot */}
        <rect x="36" y="34" width="112" height="116" rx="5" fill="var(--crimson-tint)" stroke="var(--crimson-line)" />
        <rect x="52" y="54" width="80" height="58" rx="3" fill="var(--ink-void)" stroke="var(--ink-rule-strong)" />
        <circle cx="74" cy="76" r="6" fill="var(--crimson)" />
        <path d="M58 106L82 86L98 98L114 82L126 106H58Z" fill="var(--ink-rule-strong)" />
        <text x="92" y="132" textAnchor="middle" fill="var(--paper-soft)" fontSize="9" fontFamily="JetBrains Mono, monospace">side GIF / img</text>

        {/* Right module list */}
        <text x="168" y="47" fill="var(--paper)" fontSize="10.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">my-setup</text>
        <line x1="168" y1="55" x2="342" y2="55" stroke="var(--ink-rule)" />
        {[
          { k: 'OS', v: 'Windows 11' },
          { k: 'CPU', v: 'live load' },
          { k: 'GPU', v: 'live load' },
          { k: 'RAM', v: 'memory / swap' },
          { k: 'Disk', v: 'mount usage' },
          { k: 'IP', v: 'local address' },
        ].map((row, idx) => (
          <g key={row.k}>
            <text x="168" y={73 + idx * 14.5} fill="var(--crimson-text)" fontSize="9.2" fontFamily="JetBrains Mono, monospace">{row.k}</text>
            <text x="218" y={73 + idx * 14.5} fill="var(--paper-soft)" fontSize="9.2" fontFamily="JetBrains Mono, monospace">{row.v}</text>
          </g>
        ))}
      </svg>
      <div className="schematic__code" aria-hidden="true">
        <code>
          <span className="tok-k">config</span> ~/.config/sysinfo/config.jsonc
          {'\n'}
          <span className="tok-k">reload</span> live edits without relaunching
          {'\n'}
          <span className="tok-c">// WinUI 3 + Mica backdrop</span>
        </code>
      </div>
    </div>
  )
}

const SCHEMATICS = {
  cpgen: CpgenSchematic,
  desktop: DesktopSchematic,
  sysinfo: SysinfoSchematic,
}

export default function Hero() {
  const [activeMode, setActiveMode] = useState('cpgen')
  const mode = MODES.find((m) => m.id === activeMode) ?? MODES[0]
  const Schematic = SCHEMATICS[mode.id]

  const onTabKeyDown = (e, idx) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const nextIdx =
      e.key === 'ArrowRight'
        ? (idx + 1) % MODES.length
        : (idx - 1 + MODES.length) % MODES.length
    setActiveMode(MODES[nextIdx].id)
  }

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__origin arrive">Ha Tinh, Vietnam</p>

          <h1 className="hero__title arrive arrive--delay-1">Hoang Nam</h1>

          <p className="hero__lead arrive arrive--delay-2">
            Student developer building compilers, Tauri and WinUI 3 desktop
            tools, Django web apps, and Rust experiments to solve real competitive programming and daily-driver annoyances.
          </p>

          <div className="hero__actions arrive arrive--delay-3">
            <button
              type="button"
              className="hero__btn hero__btn--primary"
              onClick={scrollToProjects}
            >
              <span>Explore work</span>
              <ArrowDown size={16} strokeWidth={2} />
            </button>

            <a
              className="hero__btn hero__btn--secondary"
              href="https://github.com/odetteSpessiva"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>GitHub</span>
              <ArrowUpRight size={15} strokeWidth={1.8} />
            </a>

            <a
              className="hero__btn hero__btn--secondary"
              href="https://discord.com/users/1235584744964620360"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Discord</span>
              <ArrowUpRight size={15} strokeWidth={1.8} />
            </a>
          </div>
        </div>

        <aside
          className="workbench arrive arrive--delay-2"
          aria-label="Engineering focus preview"
        >
          <div className="workbench__tabs" role="tablist" aria-label="Domain previews">
            {MODES.map((item, idx) => {
              const selected = item.id === activeMode
              return (
                <button
                  key={item.id}
                  id={`tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`panel-${item.id}`}
                  tabIndex={selected ? 0 : -1}
                  className={`workbench__tab ${selected ? 'workbench__tab--active' : ''}`}
                  onClick={() => setActiveMode(item.id)}
                  onKeyDown={(e) => onTabKeyDown(e, idx)}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          <div
            id={`panel-${mode.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${mode.id}`}
            className="workbench__panel"
          >
            <div className="workbench__bar">
              <span className="workbench__artifact">{mode.artifact}</span>
              <span className="workbench__meta">{mode.meta}</span>
            </div>

            <Schematic />

            <p className="workbench__caption">{mode.caption}</p>
          </div>
        </aside>
      </div>
    </section>
  )
}
