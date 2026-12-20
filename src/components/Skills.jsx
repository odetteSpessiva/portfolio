import './Skills.css'

const SKILL_GROUPS = [
  {
    category: 'Languages',
    items: [
      { name: 'Python', note: 'CPGen DSL, Django, scrapers' },
      { name: 'TypeScript', note: 'CPGen Studio UI & web tools' },
      { name: 'Rust', note: 'Tauri backend & terminal Snake' },
      { name: 'C#', note: 'sysinfo Windows utility' },
    ],
  },
  {
    category: 'Desktop & UI',
    items: [
      { name: 'Tauri', note: 'Cross-layer desktop packaging' },
      { name: 'WinUI 3 / .NET 10', note: 'Native Windows GUI & Mica' },
      { name: 'React', note: 'Interactive web interfaces' },
      { name: 'HTML / CSS / SCSS', note: 'Custom templates & styling' },
    ],
  },
  {
    category: 'Web & backend',
    items: [
      { name: 'Django', note: 'Istar web app & CHTOJ' },
      { name: 'DMOJ / CHTOJ', note: 'Online judge fork & contests' },
      { name: 'JavaScript', note: 'Async voting & judge UI' },
      { name: 'Timetable parsing', note: 'School tkb scheduling engine' },
    ],
  },
  {
    category: 'Compilers & automation',
    items: [
      { name: 'Lexer / Pratt parser', note: 'Indentation-aware CPGen compiler' },
      { name: 'Python AST', note: 'Hygiene-scoped code emission' },
      { name: 'VS Code grammars', note: 'TextMate syntax highlighting' },
      { name: 'ddddocr / threading', note: 'ht-score-scraper automation' },
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="band skills">
      <div className="container">
        <div className="skills__header">
          <h2 className="band-heading">Tools &amp; stack</h2>
          <p className="band-lead">
            The languages and frameworks that actually show up in my public
            repositories, paired with what I built with them.
          </p>
        </div>

        <div className="skills__matrix">
          {SKILL_GROUPS.map(({ category, items }) => (
            <div className="skill-group" key={category}>
              <h3 className="skill-group__title">{category}</h3>
              <ul className="skill-group__list">
                {items.map(({ name, note }) => (
                  <li className="skill-group__item" key={name}>
                    <span className="skill-group__name">{name}</span>
                    <span className="skill-group__note">{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
