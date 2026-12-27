import { toolkit } from '../../data/work'
import { Code2 } from 'lucide-react'
import SectionIntro from '../ui/SectionIntro'

export default function Skills() {
  return <section id="skills" aria-labelledby="skills-title" className="skills-section max-w-7xl mx-auto px-4 py-20 text-white sm:px-6 lg:px-8">
    <SectionIntro icon={Code2} label="My Toolkit" title="Skills & Technologies"
      description="The tools I use across frontend interfaces, backend development and integrations." id="skills-title" />
    <div className="skills-list">
      {Object.entries(toolkit).map(([category, items]) =>
        <article key={category} className="skills-row">
          <div className="skills-row-heading">
            <span className="skills-row-mark" aria-hidden="true" />
            <h3>{category}</h3>
          </div>
          <ul className="skills-items" aria-label={`${category} technologies`}>
            {items.map(item => <li key={item}>{item}</li>)}
          </ul>
        </article>
      )}
    </div>
  </section>
}
