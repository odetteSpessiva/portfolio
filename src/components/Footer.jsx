import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a
          className="footer__logo"
          href="https://wutheringwaves.fandom.com/wiki/Chisa"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="footer__bracket">[</span>chisa fan:3
          <span className="footer__bracket">]</span>
        </a>
        <span className="footer__copy">
          Vibe coded into existence with love:3
        </span>
      </div>
    </footer>
  )
}
