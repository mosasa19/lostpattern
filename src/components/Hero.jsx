import siteConfig from '../config/siteConfig'
import { formatPrice, whatsappLink } from '../config/helpers'
import BookCover from './BookCover'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-28 sm:pb-28 sm:pt-36 lg:pb-32 lg:pt-40">
      <div className="shell">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          {/* Copy */}
          <div>
            <div className="reveal inline-flex items-center gap-2.5 rounded-full border border-gold/25 bg-gold/5 px-3.5 py-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
              </span>
              <span className="font-mono text-[0.58rem] uppercase tracking-[0.3em] text-gold-light">
                Now available · {formatPrice(siteConfig.BOOK_PRICE)}
              </span>
            </div>

            <h1 className="reveal mt-7 font-display text-fluid-hero font-semibold text-cream">
              <span className="block">The Lost</span>{' '}
              <span className="block bg-[length:200%_auto] text-gradient-gold animate-sheen">Pattern</span>
            </h1>

            <p className="reveal mt-5 max-w-xl font-mono text-[0.7rem] uppercase tracking-[0.28em] text-stone-light">
              {siteConfig.BOOK_SUBTITLE}
            </p>

            <p className="reveal mt-6 max-w-xl text-base leading-relaxed text-stone-light sm:text-lg">
              {siteConfig.BOOK_DESCRIPTION}
            </p>

            <div className="reveal mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#order" className="btn-primary">
                Order your copy
                <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 10h11M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href={whatsappLink(
                  siteConfig.WHATSAPP_NUMBER,
                  `Hi ${siteConfig.AUTHOR_NAME.split(' ')[0]}, I'd like to order ${siteConfig.BOOK_TITLE}.`,
                )}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="currentColor">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.97L2 22l5.25-1.38a9.9 9.9 0 004.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.13a8.2 8.2 0 01-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.2 8.2 0 01-1.26-4.36c0-4.54 3.7-8.23 8.24-8.23a8.2 8.2 0 018.22 8.24c0 4.54-3.7 8.21-8.24 8.21zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.4-.12-.56.13-.17.25-.64.81-.79.98-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.23-.17-.48-.29z" />
                </svg>
                Message on WhatsApp
              </a>
            </div>

            <dl className="reveal mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-cream/10 pt-6">
              {[
                { k: 'Price', v: formatPrice(siteConfig.BOOK_PRICE) },
                { k: 'Order via', v: 'EFT / WhatsApp' },
                { k: 'Copies', v: 'Direct from author' },
              ].map((item) => (
                <div key={item.k}>
                  <dt className="font-mono text-[0.55rem] uppercase tracking-[0.26em] text-stone">{item.k}</dt>
                  <dd className="mt-1.5 text-sm font-medium text-cream-soft">{item.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Book */}
          <div className="reveal relative">
            <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
              <div className="h-64 w-64 rounded-full border border-gold/15 sm:h-80 sm:w-80" />
              <div className="absolute h-80 w-80 rounded-full border border-gold/10 sm:h-[26rem] sm:w-[26rem]" />
              <div className="absolute h-[26rem] w-[26rem] animate-spin-slow rounded-full border border-dashed border-gold/15 sm:h-[32rem] sm:w-[32rem]" />
            </div>

            <BookCover className="relative mx-auto animate-floaty" />

            <div className="absolute -left-2 bottom-10 hidden rounded-full border border-cream/10 bg-ink/70 px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.24em] text-gold-light backdrop-blur sm:block">
              {siteConfig.AUTHOR_NAME}
            </div>
            <div className="absolute -right-2 top-10 hidden rounded-full border border-cream/10 bg-ink/70 px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.24em] text-stone-light backdrop-blur sm:block">
              Divine alignment
            </div>
          </div>
        </div>

        <div className="reveal mt-16 flex items-center gap-4">
          <span className="font-mono text-[0.55rem] uppercase tracking-[0.3em] text-stone">Scroll</span>
          <div className="hairline" />
          <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4 text-gold/70" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M10 3v13M5 11l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </section>
  )
}
