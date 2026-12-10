import siteConfig from '../config/siteConfig'
import { mailtoLink, whatsappLink } from '../config/helpers'

const LINKS = [
  { href: '#book', label: 'The Book' },
  { href: '#inside', label: 'Inside' },
  { href: '#author', label: 'Author' },
  { href: '#order', label: 'Order' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-cream/10 py-12">
      <div className="shell">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/40 font-display text-sm font-semibold text-gold-light">
                LP
              </span>
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-cream/80">
                {siteConfig.BOOK_TITLE}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-stone">
              {siteConfig.BOOK_SUBTITLE} by {siteConfig.AUTHOR_NAME}.
            </p>
          </div>

          <nav className="flex flex-col gap-3" aria-label="Footer">
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.26em] text-stone">Explore</p>
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-stone-light transition hover:text-gold-light"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.26em] text-stone">Contact</p>
            <a
              href={whatsappLink(siteConfig.WHATSAPP_NUMBER, `Hi, I'd like to order ${siteConfig.BOOK_TITLE}.`)}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-stone-light transition hover:text-gold-light"
            >
              WhatsApp
            </a>
            <a
              href={mailtoLink(siteConfig.AUTHOR_EMAIL, siteConfig.BOOK_TITLE, '')}
              className="break-all text-sm text-stone-light transition hover:text-gold-light"
            >
              {siteConfig.AUTHOR_EMAIL}
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-cream/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.22em] text-stone">
            © {new Date().getFullYear()} {siteConfig.AUTHOR_NAME}. All rights reserved.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 font-mono text-[0.55rem] uppercase tracking-[0.22em] text-stone-light transition hover:text-gold-light"
          >
            Back to top
            <svg viewBox="0 0 20 20" aria-hidden="true" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M10 16V4M5 9l5-5 5 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}
