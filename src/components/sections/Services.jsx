import { ArrowDownRight, Database, Monitor, ShoppingCart } from 'lucide-react'
import { services } from '../../data/services'
import SectionIntro from '../ui/SectionIntro'

const serviceIcons = { Monitor, Database, ShoppingCart }

export default function Services({ onEnquire }) {
  return (
    <section id="services" aria-labelledby="services-title" className="mx-auto max-w-7xl px-4 py-20 text-white sm:px-6 lg:px-8">
      <SectionIntro icon={Monitor} label="My Services" title="What I Offer" id="services-title"
        description="Frontend interfaces, connected applications and commerce experiences built around real needs." />
      <div className="border-t border-white/20">
        {services.map(service => {
          const Icon = serviceIcons[service.icon]
          return (
            <article key={service.id} className="group grid items-center gap-5 border-b border-white/15 py-7 md:grid-cols-[2fr_2fr_auto] md:gap-8 md:py-10">
              <div className="flex items-center gap-4 sm:gap-5">
                <div className="shrink-0 rounded-2xl border border-primary/20 bg-primary/10 p-3 text-primary">
                  <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-semibold tracking-tight lg:text-3xl">{service.title}</h3>
              </div>
              <p className="max-w-md leading-relaxed text-white/70">{service.description}</p>
              <a href="#contact" onClick={() => onEnquire(service.title)}
                aria-label={'Enquire about ' + service.title}
                className="inline-flex w-fit items-center gap-3 rounded-full border border-white/25 px-5 py-3 font-medium transition-colors hover:bg-primary hover:border-primary hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                Enquire <ArrowDownRight size={18} aria-hidden="true" />
              </a>
            </article>
          )
        })}
      </div>
    </section>
  )
}
