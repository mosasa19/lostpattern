import siteConfig from '../config/siteConfig'
import { formatPrice } from '../config/helpers'
import SectionHeading from './SectionHeading'

export default function BookShowcase() {
  const specs = [
    ['Title', siteConfig.BOOK_TITLE],
    ['Subtitle', siteConfig.BOOK_SUBTITLE],
    ['Author', siteConfig.AUTHOR_NAME],
    ['Price', formatPrice(siteConfig.BOOK_PRICE)],
    ['Availability', 'Available now'],
    ['Ordering', 'EFT or WhatsApp'],
  ]

  return (
    <section id="book" className="relative py-20 sm:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
        <div>
          <SectionHeading
            index="01"
            eyebrow="The book"
            title="A pattern you were never meant to lose."
            description={siteConfig.BOOK_DESCRIPTION}
          />

          <div className="reveal mt-8 space-y-5 text-sm leading-relaxed text-stone-light sm:text-base">
            <p>
              Somewhere between the plans you made and the life you actually live, a pattern slipped
              out of reach. <span className="text-cream">{siteConfig.BOOK_TITLE}</span> is about
              finding it again — not by working harder, but by seeing clearly.
            </p>
            <p>
              Written with the patience of a long conversation, it moves through identity, purpose
              and biblical insight, then lands on something practical: what divine alignment looks
              like on an ordinary Tuesday.
            </p>
          </div>

          <div className="reveal mt-10 border-l-2 border-gold/50 pl-5">
            <p className="font-display text-xl leading-snug text-cream-soft sm:text-2xl">
              The premise: you are not lost — the pattern is.
            </p>
            <p className="mt-2 font-mono text-[0.55rem] uppercase tracking-[0.26em] text-stone">
              A journey back to divine alignment
            </p>
          </div>
        </div>

        <div className="reveal glass hud-brackets rounded-2xl p-6 sm:p-8">
          <p className="eyebrow">Spec sheet</p>

          <dl className="mt-6 divide-y divide-cream/10">
            {specs.map(([label, value]) => (
              <div key={label} className="flex items-baseline justify-between gap-6 py-3.5">
                <dt className="font-mono text-[0.58rem] uppercase tracking-[0.24em] text-stone">
                  {label}
                </dt>
                <dd className="text-right text-sm text-cream-soft">{value}</dd>
              </div>
            ))}
          </dl>

          <a href="#order" className="btn-primary mt-8 w-full">
            Order · {formatPrice(siteConfig.BOOK_PRICE)}
          </a>
          <p className="mt-4 text-center font-mono text-[0.55rem] uppercase tracking-[0.22em] text-stone">
            Confirmed personally by WhatsApp
          </p>
        </div>
      </div>
    </section>
  )
}
