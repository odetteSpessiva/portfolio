import './About.css'

const FACTS = [
  { label: 'Focus', value: 'Desktop apps, compilers & web tooling' },
  { label: 'Languages', value: 'Python, TypeScript, Rust, C#' },
  { label: 'Frameworks', value: 'Tauri, WinUI 3 (.NET 10), Django' },
  { label: 'Based in', value: 'Ha Tinh, Vietnam' },
]

export default function About() {
  return (
    <section id="about" className="band about">
      <div className="container about__grid">
        <div className="about__left">
          <h2 className="band-heading">
            Code is the medium. Curiosity is the method.
          </h2>
          <dl className="about__facts">
            {FACTS.map(({ label, value }) => (
              <div key={label} className="about__fact">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="about__prose">
          <p>
            I&rsquo;m Nguyễn Hoàng Nam (odetteSpessiva), a student in Vietnam
            who builds practical tools from scratch: whether that&rsquo;s a
            custom indentation-based DSL that compiles to Python ASTs, a Tauri
            desktop app for generating competitive programming test suites, or a
            lightweight WinUI 3 system monitor with a Mica backdrop.
          </p>
          <p>
            Most of my projects start from something I actually want to exist:
            faster test generation for problem setting, timetable parsing and
            online judging for Chuyên Hà Tĩnh, or a cute fastfetch-style GUI
            without wrestling with DLLs.
          </p>
          <p>
            I like moving across the stack depending on the problem. Python and
            Django for web apps and scrapers, TypeScript and Rust for desktop
            tooling, and C# on .NET 10 when building native Windows utilities.
          </p>
        </div>
      </div>
    </section>
  )
}
