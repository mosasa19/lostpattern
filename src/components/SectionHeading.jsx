export default function SectionHeading({ index, eyebrow, title, description, align = 'left' }) {
  const centered = align === 'center'

  return (
    <div className={`reveal max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}>
      <p className="eyebrow">
        <span className="text-gold/60">//</span> {index} — {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-fluid-h2 font-semibold text-cream">{title}</h2>
      {description && (
        <p className={`mt-5 text-sm leading-relaxed text-stone-light sm:text-base ${centered ? 'mx-auto max-w-xl' : ''}`}>
          {description}
        </p>
      )}
    </div>
  )
}
