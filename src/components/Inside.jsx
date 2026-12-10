import siteConfig from '../config/siteConfig'
import SectionHeading from './SectionHeading'

export default function Inside() {
  return (
    <section id="inside" className="relative py-20 sm:py-28">
      <div className="shell">
        <SectionHeading
          index="02"
          eyebrow="Inside the book"
          title="Six roads that lead back"
          description="Each theme turns a different lens on the same question: how did the pattern get lost — and how do you find it again?"
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.THEMES.map((theme, index) => (
            <article
              key={theme.title}
              className="reveal group relative overflow-hidden rounded-2xl border border-cream/10 bg-white/[0.02] p-6 transition duration-500 hover:-translate-y-1 hover:border-gold/40 hover:bg-gold/[0.04]"
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-gold/70">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="h-px w-10 bg-cream/10 transition-colors duration-500 group-hover:bg-gold/50" />
              </div>

              <h3 className="mt-5 font-display text-xl font-semibold text-cream">{theme.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-light">{theme.text}</p>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-gold/15 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />
            </article>
          ))}
        </div>

        <p className="reveal mt-10 font-mono text-[0.6rem] uppercase tracking-[0.26em] text-stone">
          …and a final chapter on the road home.
        </p>
      </div>
    </section>
  )
}
