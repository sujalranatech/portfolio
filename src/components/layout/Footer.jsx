import React from 'react'
import FadeIn from '../animations/FadeIn'
import { NAV_LINKS, PERSONAL_INFO, SOCIAL_LINKS } from '../../utils/constants'
import { Github, Heart, Linkedin, Mail, MapPin, Twitter } from 'lucide-react'
import { scrollToSection } from '../../hooks/useScrollSpy'

const Footer = () => {
  const socialIcons = {
    github: Github,
    linkedin: Linkedin,
    twitter: Twitter,
  }

  return (
    <footer className="relative bg-black border-t border-white/10 overflow-hidden">
      {/* Glow background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand / Info */}
          <FadeIn delay={0}>
            <div>
              <h3 className="text-3xl font-bold bg-linear-to-r from-primary/80 via-primary to-primary/80 bg-clip-text text-transparent mb-4">
                {PERSONAL_INFO.name.split(' ')[0]}
              </h3>

              <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-sm">
                {PERSONAL_INFO.tagline}
              </p>

              <div className="space-y-3">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="group flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/40 transition-all"
                >
                  <span className="p-2 rounded-lg bg-primary/10">
                    <Mail className="w-4 h-4 text-primary" />
                  </span>
                  <span className="text-sm text-white/70 group-hover:text-white">
                    {PERSONAL_INFO.email}
                  </span>
                </a>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="p-2 rounded-lg bg-primary/10">
                    <MapPin className="w-4 h-4 text-primary" />
                  </span>
                  <span className="text-sm text-white/70">
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Quick Links */}
          <FadeIn delay={100}>
            <div>
              <h4 className="text-white font-semibold mb-6 text-lg">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {NAV_LINKS.map(link => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className="group flex cursor-pointer items-center gap-3 text-sm text-white/60 hover:text-primary transition-all"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-white/30 group-hover:bg-primary group-hover:scale-125 transition-all" />
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* Social */}
          <FadeIn delay={200}>
            <div>
              <h4 className="text-white font-semibold mb-6 text-lg">
                Connect With Me
              </h4>
              <p className="text-white/60 text-sm mb-6 max-w-sm">
                Have a project or role in mind? Send me the details.
              </p>

              <div className="flex flex-wrap gap-3">
                {Object.entries(SOCIAL_LINKS).map(([platform, url]) => {
                  const Icon = socialIcons[platform]
                  if (!Icon) return null

                  return (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Connect on ${platform}`}
                      className="group relative p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/50 hover:scale-110 transition-all"
                    >
                      <Icon className="w-5 h-5 text-white/60 group-hover:text-primary transition-colors" />
                      <span className="absolute inset-0 rounded-xl bg-linear-to-br from-primary/0 to-primary/0 group-hover:from-primary/10 group-hover:to-primary/5 transition-all pointer-events-none" />
                    </a>
                  )
                })}
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Bottom bar */}
        <FadeIn delay={300}>
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/50 text-sm">
              © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
            </p>

            <p className="flex items-center gap-2 text-white/50 text-sm">
              Built with
              <Heart className="w-4 h-4 text-primary fill-primary animate-pulse" />
              using React & Tailwind CSS
            </p>
          </div>
        </FadeIn>
      </div>
    </footer>
  )
}

export default Footer
