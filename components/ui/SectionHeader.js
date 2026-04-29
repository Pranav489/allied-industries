// /components/ui/SectionHeader.js
export default function SectionHeader({ label, title, subtitle, light = false, center = false }) {
  const headingColor = light ? '#ffffff' : '#393190'
  const subtitleColor = light ? 'rgba(255,255,255,0.65)' : '#9097b5'
  const align = center ? 'text-center items-center' : ''

  return (
    <div className={`flex flex-col ${align} mb-12`}>
      {label && (
        <span className="section-label mb-3">{label}</span>
      )}
      <span className="accent-line" style={center ? { margin: '0 auto 1.25rem' } : {}} />
      <h2
        className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight"
        style={{ color: headingColor, maxWidth: center ? '720px' : undefined }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="mt-4 text-base md:text-lg leading-relaxed"
          style={{ color: subtitleColor, maxWidth: center ? '640px' : '560px' }}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
