import {
  Target,
  Zap,
  ShoppingCart,
  Briefcase,
  Gauge,
} from 'lucide-react'
import React, { useState } from 'react'
import { categories, projects } from '../../data/projects'
import ProjectCard from '../ui/ProjectCard'
import FadeIn from '../animations/FadeIn'
import SectionIntro from '../ui/SectionIntro'

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        )

  const handleCategoryChange = setActiveCategory

  // Category icon mapping
  const categoryIcons = {
    All: Target,
    'E-Commerce': ShoppingCart,
    'Full Stack': Zap,
    'Developer Tools': Gauge,
  }

  return (
    <section
      id="projects"
      className="relative py-20 bg-black overflow-hidden"
    >
      <div className="absolute overflow-hidden inset-0">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/20 opacity-20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-primary/20 opacity-20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/3 w-96 h-96 bg-primary/10 opacity-20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionIntro icon={Briefcase} label="My Work" title="Featured Projects"
          description="Explore my live work across web performance, messaging, commerce, and hotel inquiries." />

        {/* Category filter */}
        <FadeIn delay={100}>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`flex items-center gap-2 cursor-pointer px-5 py-2.5 rounded-full text-sm font-medium border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                  activeCategory === category
                    ? 'bg-primary/15 border-primary/40 text-primary'
                    : 'bg-white/5 border-white/10 text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                {categoryIcons[category] &&
                  React.createElement(
                    categoryIcons[category],
                    { className: 'w-4 h-4', 'aria-hidden': true }
                  )}
                <span>{category}</span>
              </button>
            ))}
          </div>
        </FadeIn>

        <div className={`grid gap-6 ${
          filteredProjects.length === 1
            ? 'max-w-xl mx-auto'
            : filteredProjects.length === 2
              ? 'md:grid-cols-2 max-w-4xl mx-auto'
              : filteredProjects.length === 3
                ? 'md:grid-cols-2 lg:grid-cols-3'
                : 'md:grid-cols-2'
        }`}>
          {filteredProjects.map(project =>
            <ProjectCard key={project.id} project={project} />
          )}
        </div>
      </div>
    </section>
  )
}

export default Projects
