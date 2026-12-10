export default function BackgroundFX() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-ink" />

      {/* Aurora orbs */}
      <div className="absolute -top-48 left-1/2 h-[46rem] w-[46rem] -translate-x-1/2 animate-drift rounded-full bg-gold/10 blur-[140px]" />
      <div className="absolute -left-40 top-1/3 h-[30rem] w-[30rem] animate-drift rounded-full bg-clay/15 blur-[130px] [animation-delay:-6s]" />
      <div className="absolute -right-32 bottom-0 h-[34rem] w-[34rem] animate-drift rounded-full bg-gold-dark/10 blur-[150px] [animation-delay:-12s]" />

      {/* Grid + horizon */}
      <div className="absolute inset-0 bg-grid-fine opacity-60 [background-size:64px_64px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_30%,transparent_100%)]" />
      <div className="absolute inset-x-0 top-[68vh] h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />

      {/* Film grain */}
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-soft-light"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(4,3,2,0.9)_100%)]" />
    </div>
  )
}
