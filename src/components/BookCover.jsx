import siteConfig from '../config/siteConfig'

/**
 * The book cover, built entirely from CSS + SVG so no image asset is required.
 * Swap it for a real cover image when one is available.
 */
export default function BookCover({ className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <div
        aria-hidden="true"
        className="absolute -inset-8 rounded-[3rem] bg-gold/15 blur-3xl"
      />

      <div className="relative [perspective:1600px]">
        <div className="relative mx-auto aspect-[2/3] w-full max-w-[17rem] [transform:rotateY(-16deg)_rotateX(4deg)] [transform-style:preserve-3d] transition-transform duration-700 hover:[transform:rotateY(-8deg)_rotateX(2deg)] sm:max-w-[19rem]">
          {/* Page block */}
          <div className="absolute inset-y-1 -right-2.5 w-4 rounded-r-md bg-gradient-to-r from-cream/80 via-cream/35 to-transparent" />
          <div className="absolute inset-y-2 -right-1 w-2.5 rounded-r bg-gold/40" />

          {/* Front cover */}
          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[5px] rounded-l-md border border-gold/30 bg-gradient-to-br from-charcoal-light via-charcoal to-ink p-5 shadow-book sm:p-6">
            {/* Spine */}
            <div className="absolute inset-y-0 left-0 w-[7%] bg-gradient-to-r from-black/70 via-black/25 to-transparent" />
            <div className="absolute inset-y-0 left-[7%] w-px bg-gold/25" />

            {/* Cover grid */}
            <div className="absolute inset-0 bg-grid-fine opacity-30 [background-size:32px_32px]" />

            {/* Sacred-geometry ornament */}
            <svg
              viewBox="0 0 200 200"
              aria-hidden="true"
              className="absolute -right-10 top-1/2 h-56 w-56 -translate-y-1/2 animate-spin-slow text-gold/25"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
            >
              <circle cx="100" cy="100" r="92" />
              <circle cx="100" cy="100" r="64" strokeDasharray="3 6" />
              <circle cx="100" cy="100" r="36" />
              <path d="M100 8v184M8 100h184" strokeDasharray="2 9" />
              <path d="M36 36l128 128M164 36L36 164" strokeDasharray="2 9" opacity="0.5" />
            </svg>

            <div className="relative pl-2">
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.42em] text-gold/80">
                {siteConfig.AUTHOR_NAME}
              </p>
              <div className="mt-2 h-px w-10 bg-gold/50" />
            </div>

            <div className="relative pl-2">
              <h3 className="font-display text-[clamp(1.7rem,4.2vw,2.4rem)] font-semibold leading-[0.95] text-cream">
                The Lost
                <br />
                <span className="text-gradient-gold">Pattern</span>
              </h3>
              <p className="mt-3 max-w-[12rem] font-mono text-[0.55rem] uppercase leading-relaxed tracking-[0.24em] text-stone-light">
                A Journey Back to Divine Alignment
              </p>
            </div>

            <div className="relative flex items-center justify-between pl-2">
              <div className="h-[3px] w-14 bg-road-line text-gold/60" />
              <span className="grid h-7 w-7 place-items-center rounded-full border border-gold/40">
                <span className="h-1.5 w-1.5 rounded-full bg-gold/80" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
