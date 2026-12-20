import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import './Contact.css'

const EMAIL = 'nambun401@gmail.com'

const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    handle: 'odetteSpessiva',
    href: 'https://github.com/odetteSpessiva',
  },
  {
    label: 'Discord',
    handle: 'Direct message',
    href: 'https://discord.com/users/1235584744964620360',
  },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback: open mail client if clipboard access is unavailable
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <section id="contact" className="band contact">
      <div className="container contact__grid">
        <div className="contact__intro">
          <h2 className="band-heading">Let&rsquo;s build something</h2>
          <p className="band-lead contact__lead">
            Open to collaborations, contests, and interesting engineering
            problems.
          </p>

          <div className="contact__email-actions">
            <a className="contact__mail-btn" href={`mailto:${EMAIL}`}>
              <Mail size={16} strokeWidth={1.9} />
              <span>{EMAIL}</span>
            </a>

            <button
              type="button"
              className="contact__copy-btn"
              onClick={copyEmail}
              aria-live="polite"
            >
              {copied ? (
                <>
                  <Check size={15} strokeWidth={2} />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={15} strokeWidth={1.8} />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>
        </div>

        <ul className="contact__links" aria-label="External profiles">
          {SOCIAL_LINKS.map(({ label, handle, href }) => (
            <li key={label} className="contact__row">
              <a
                className="contact__link"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact__link-name">{label}</span>
                <span className="contact__link-handle">{handle}</span>
                <ArrowUpRight
                  size={17}
                  strokeWidth={1.8}
                  className="contact__link-icon"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
