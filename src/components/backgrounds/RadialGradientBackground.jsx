export default function RadialGradientBackground({ variant = 'hero' }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className={`absolute rounded-full ${variant === 'about' ? 'about-glow' : 'hero-glow'}`} />
    </div>
  )
}
