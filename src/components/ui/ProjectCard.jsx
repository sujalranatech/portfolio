import { ExternalLink, Github, TrendingUp } from 'lucide-react';
import React from 'react'

const ProjectCard = ({project}) => {

  const { title, description, image, technologies, metrics, demoUrl, githubUrl } = project;
  return (
    <article id={project.id} className='group relative flex h-full flex-col scroll-mt-24 bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-300'>
      <div className='relative h-56 shrink-0 overflow-hidden'>
        <img src={import.meta.env.BASE_URL + image} alt={title + " live site preview"} className='w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110' />

        <div className='absolute inset-0 bg-linear-to-t from-black via-black/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300'></div>

        <div className='absolute top-4 left-4'>
          <span className='px-3 py-1 text-xs font-medium text-white bg-black/40 backdrop-blur-sm border border-white/20 rounded-full'>
            {project.category}
          </span>
        </div>
      </div>

      <div className='flex flex-1 flex-col p-6 space-y-4'>
        <div>
          <h3 className='text-xl font-semibold text-white mb-2 group-hover:text-[#A8FF8D] transition-colors duration-300'>
            {title}
          </h3>
          <p className='text-white/70 text-sm leading-relaxed'>
            {description}
          </p>
        </div>

        <ul className='space-y-2 border-l-2 border-primary/60 pl-4 text-sm text-white/80'>
          {project.features.slice(0, 2).map(feature => <li key={feature}>{feature}</li>)}
        </ul>

        <div className='flex flex-wrap gap-2'>
          {technologies.map((tech , index) => (
            <span
              key={index}
              className='px-3 py-1 text-xs font-medium text-primary bg-primary/10 border border-primary/20 rounded-lg hover:bg-primary/20 transition-colors duration-200'
            >
              {tech}
            </span>
          ))}
        </div>

        <details className="text-sm text-white/80">
          <summary className="cursor-pointer select-none text-primary hover:text-white transition-colors">
            More project details
          </summary>
          <ul className="list-disc pl-5 mt-3 space-y-1">{project.features.slice(2).map(feature => <li key={feature}>{feature}</li>)}</ul>
          {project.id === 'real-time-chat' && <p className="mt-3 text-white/70 leading-relaxed">The React interface communicates with the Node.js server through Socket.io. MongoDB provides storage, while socket events carry live messages to connected clients.</p>}
        </details>
        {(demoUrl || githubUrl) && <div className='mt-auto flex flex-wrap gap-4 border-t border-white/10 pt-4'>
          {demoUrl && <a href={demoUrl} target='_blank' rel='noopener noreferrer' className='inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-white focus-visible:outline-2 focus-visible:outline-primary'>
            View live site <ExternalLink size={16} aria-hidden='true' />
          </a>}
          {githubUrl && <a href={githubUrl} target='_blank' rel='noopener noreferrer' className='inline-flex items-center gap-2 text-sm font-semibold text-white/75 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary'>
            View code <Github size={16} aria-hidden='true' />
          </a>}
        </div>}
        {metrics && (
          <div className='flex items-center gap-2 pt-3 border-t border-white/10'>
            <TrendingUp className='w-4 h-4 text-gray-400' />
            <p className='text-sm font-medium text-gray-400'>{metrics}</p>
          </div>
        )}
      </div>
    </article>
  )
}

export default ProjectCard
