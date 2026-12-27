import FadeIn from '../animations/FadeIn'
import React from 'react'

export default function SectionIntro({ icon, label, title, description, id }) {
  return <FadeIn delay={0}>
    <div className="text-center mb-12">
      <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-6">
        {React.createElement(icon, { className: 'w-4 h-4 text-primary', 'aria-hidden': true })}
        <span className="text-sm text-primary font-medium">{label}</span>
      </div>
      <h2 id={id} className="text-4xl lg:text-5xl font-normal text-white mb-4">{title}</h2>
      <p className="text-lg text-white/60 max-w-2xl mx-auto">{description}</p>
    </div>
  </FadeIn>
}
