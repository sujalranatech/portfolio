import { experience } from '../../data/work'
import { BriefcaseBusiness } from 'lucide-react'
import FadeIn from '../animations/FadeIn'
import SectionIntro from '../ui/SectionIntro'

export default function Experience() {
  return (
    <section id="experience" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-white">
      <SectionIntro icon={BriefcaseBusiness} label="My Journey" title="Work Experience"
        description="The teams and projects that have shaped how I build for the web." />
      <FadeIn delay={100}>
        <div className="grid md:grid-cols-2 gap-6">
          {experience.map(job => (
            <article key={job.company} className="rounded-2xl bg-white/5 border border-white/10 p-6 sm:p-8 hover:border-primary/30 transition-colors duration-300">
              <p className="text-sm font-medium text-primary mb-3">{job.start} – {job.end}</p>
              <h3 className="text-2xl font-semibold text-white">{job.role}</h3>
              <p className="text-base font-medium text-white/60 mt-1">{job.company}</p>
              <ul className="space-y-2 border-l-2 border-primary/50 pl-4 mt-5 text-sm leading-relaxed text-white/75">
                {job.bullets.map(line => <li key={line}>{line}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </FadeIn>
    </section>
  )
}
