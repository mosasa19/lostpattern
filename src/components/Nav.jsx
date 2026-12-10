import { useEffect, useState } from 'react'
import siteConfig from '../config/siteConfig'
import { formatPrice } from '../config/helpers'

const LINKS = [
  { href: '#book', label: 'The Book' },
  { href: '#inside', label: 'Inside' },
  { href: '#author', label: 'Author' },
  { href: '#order', label: 'Order' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY
      const height = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(top > 24)
      setProgress(height > 0 ? Math.min(100, (top / height) * 100) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open
          ? 'border-b border-cream/10 bg-ink/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      {/* Reading progress */}
      <div className="h-px w-full bg-cream/5">
        <div
          className="h-px bg-gradient-to-r from-gold-dark via-gold-light to-gold-dark"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="shell flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
        <a href="#top" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/40 font-display text-sm font-semibold text-gold-light">
            LP
          </span>
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-cream/80 transition group-hover:text-gold-light">
            The Lost Pattern
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-stone-light transition hover:text-gold-light"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#order"
            className="hidden rounded-full border border-gold/50 px-5 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-gold-light transition hover:bg-gold hover:text-ink sm:inline-flex"
          >
            Order · {formatPrice(siteConfig.BOOK_PRICE)}
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-300 ${
                  open ? 'translate-y-1.5 rotate-45' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-px w-full bg-current transition-opacity duration-300 ${
                  open ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-3 h-px w-full bg-current transition-transform duration-300 ${
                  open ? '-translate-y-1.5 -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden transition-[max-height,opacity] duration-500 md:hidden ${
          open ? 'visible max-h-96 opacity-100' : 'invisible max-h-0 opacity-0'
        }`}
      >
        <nav className="shell flex flex-col gap-1 py-4" aria-label="Mobile">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-3 font-mono text-xs uppercase tracking-[0.22em] text-stone-light transition hover:bg-white/5 hover:text-gold-light"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#order"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center rounded-full bg-gold px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-ink"
          >
            Order · {formatPrice(siteConfig.BOOK_PRICE)}
          </a>
        </nav>
      </div>
    </header>
  )
}
