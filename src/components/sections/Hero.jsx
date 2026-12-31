import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { PERSONAL_INFO } from '../../utils/constants'
import { projects } from '../../data/projects'
import { scrollToSection } from '../../hooks/useScrollSpy'
import RadialGradientBackground from '../backgrounds/RadialGradientBackground'
import FadeIn from '../animations/FadeIn'

const featuredProjects = projects.slice(0, 2)

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-black pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
      <RadialGradientBackground />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="mb-6 flex items-center gap-3 text-sm font-semibold text-primary">
            <span className="h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            Frontend &amp; full stack developer · {PERSONAL_INFO.location}
          </p>
        </FadeIn>

        <FadeIn delay={80}>
          <h1 className="hero-title text-white">Sujal Rana.</h1>
        </FadeIn>

        <div className="mt-8 grid gap-7 border-t border-white/20 pt-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)] lg:gap-20 lg:pt-10">
          <FadeIn delay={160}>
            <p className="hero-statement max-w-[20ch] text-white">
              I build the interface and the systems behind it.
            </p>
          </FadeIn>

          <FadeIn delay={240}>
            <div className="lg:pt-1">
              <p className="max-w-lg text-base leading-relaxed text-white/65 sm:text-lg">
                From responsive React screens to real-time messaging and hotel inquiry flows, I make web products feel clear and work reliably.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <button onClick={() => scrollToSection('projects')}
                  className="inline-flex items-center gap-2 rounded-2xl bg-primary px-6 py-3.5 font-bold text-[#101b0c] transition-colors hover:bg-[#b8ff9d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                  Explore projects <ArrowDownRight size={19} aria-hidden="true" />
                </button>
                <a className="text-sm font-semibold text-white underline decoration-white/40 underline-offset-8 hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary" href={PERSONAL_INFO.resume} download>
                  Download resume
                </a>
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={320}>
          <div className="mt-16 border-t border-white/20 pt-5 lg:mt-24">
            <div className="mb-3 flex items-center justify-between gap-4">
              <h2 className="text-sm font-semibold text-white/60">Selected work</h2>
              <span className="text-xs text-white/40">{projects.length} projects</span>
            </div>
            <div className="grid gap-x-10 md:grid-cols-2">
              {featuredProjects.map((project) => (
                <button key={project.id} onClick={() => scrollToSection(project.id)}
                  className="group flex w-full items-center justify-between gap-4 border-b border-white/15 py-4 text-left focus-visible:outline-2 focus-visible:outline-primary">
                  <span className="text-lg font-semibold text-white transition-colors group-hover:text-primary">{project.title}</span>
                  <span className="flex shrink-0 items-center gap-2 text-xs text-white/55">
                    <span className="hidden sm:inline">{project.category}</span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
