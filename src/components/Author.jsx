import siteConfig from '../config/siteConfig'
import { mailtoLink, whatsappLink } from '../config/helpers'
import SectionHeading from './SectionHeading'

export default function Author() {
  const photo = siteConfig.AUTHOR_PHOTO

  return (
    <section id="author" className="relative py-20 sm:py-28">
      <div className="shell grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-16">
        <div className="reveal relative mx-auto w-full max-w-[17rem]">
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[2.2rem] bg-gradient-to-br from-gold/25 via-transparent to-clay/20 blur-2xl"
          />
          <div className="relative aspect-square overflow-hidden rounded-[1.6rem] border border-gold/30 bg-charcoal">
            {photo ? (
              <img
                src={photo}
                alt={siteConfig.AUTHOR_NAME}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="grid h-full w-full place-items-center bg-grid-fine [background-size:32px_32px]">
                <span className="text-gradient-gold font-display text-6xl font-semibold">
                  {siteConfig.AUTHOR_INITIALS}
                </span>
              </div>
            )}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[1.6rem] ring-1 ring-inset ring-cream/10" />
          </div>
        </div>

        <div>
          <SectionHeading index="03" eyebrow="The author" title={siteConfig.AUTHOR_NAME} />

          <p className="reveal mt-6 max-w-xl text-sm leading-relaxed text-stone-light sm:text-base">
            {siteConfig.AUTHOR_BIO}
          </p>

          <div className="reveal mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink(
                siteConfig.WHATSAPP_NUMBER,
                `Hi ${siteConfig.AUTHOR_NAME.split(' ')[0]}, I have a question about ${siteConfig.BOOK_TITLE}.`,
              )}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
            >
              Chat on WhatsApp
            </a>
            <a href={mailtoLink(siteConfig.AUTHOR_EMAIL, `Question about ${siteConfig.BOOK_TITLE}`, '')} className="btn-ghost">
              Email the author
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
