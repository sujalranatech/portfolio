import React, { useState, useEffect } from 'react'
import { Code, Menu, X } from 'lucide-react'
import { NAV_LINKS, PERSONAL_INFO } from '../../utils/constants'
import { scrollToSection, useScrollSpy } from '../../hooks/useScrollSpy';

const Navbar = () => {

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const activeSection = useScrollSpy(NAV_LINKS.map(link => link.id));

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (sectionId) => {
        scrollToSection(sectionId);
        setIsMenuOpen(false);
    };

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 w-full py-4 transition-all duration-300 ${isScrolled
            ? 'bg-black/75 backdrop-blur-lg border-b border-white/10'
            : 'bg-transparent'
            }`}
        >
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                <div className='flex items-center justify-between'>
                    {/* logo */}
                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className='flex items-center gap-3 cursor-pointer text-2xl font-bold text-white hover:opacity-85 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary'
                        aria-label='home'
                    >
                        <Code className='w-6 h-6 text-primary' aria-hidden='true' />
                        <span>{PERSONAL_INFO.name.split(' ')[0]}</span>
                    </button>

                    {/* desktop navigation */}

                    <nav aria-label='Primary' className='hidden md:flex items-center gap-7'>
                        {NAV_LINKS.map((link) => (
                            <button
                                key={link.id}
                                onClick={() => handleNavClick(link.id)}
                                className={`cursor-pointer text-base font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${activeSection === link.id
                                    ? 'text-primary'
                                    : 'text-white/70 hover:text-white'
                                    }`}
                            >
                                {link.label}
                            </button>
                        ))}
                    </nav>

                    {/* CTA button */}

                    <div className='hidden md:flex items-center gap-2'>
                        <button
                            onClick={() => handleNavClick('contact')}
                            className='cursor-pointer px-6 py-2.5 bg-white text-[#212121] font-semibold text-sm rounded-full border border-white hover:bg-primary hover:border-primary transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary'
                        >
                            Hire Me
                        </button>
                    </div>

                    {/* mobile menu button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className='md:hidden cursor-pointer p-2.5 text-white hover:text-primary transition-colors focus-visible:outline-2 focus-visible:outline-primary'
                        aria-label='menu'
                        aria-expanded={isMenuOpen}
                    >
                        {isMenuOpen ? <X className='w-6 h-6' /> : <Menu className='w-6 h-6' />}
                    </button>
                </div>
            </div>

            {/* mobile menu */}

            <div
                className={`md:hidden transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                <div className="bg-black/95 backdrop-blur-lg border-t border-white/10 px-4 sm:px-6 py-5 space-y-2">
                    {NAV_LINKS.map((link) => (
                        <button
                            key={link.id}
                            onClick={() => handleNavClick(link.id)}
                            className={`block w-full cursor-pointer text-left px-4 py-3 rounded-xl font-medium transition-colors duration-200 ${activeSection === link.id
                                    ? 'text-primary bg-primary/10'
                                    : 'text-white/75 hover:text-white hover:bg-white/10'
                                }`}
                        >
                            {link.label}
                        </button>
                    ))}

                    <button
                        onClick={() => handleNavClick('contact')}
                        className="w-full cursor-pointer px-6 py-3.5 bg-white text-[#212121] font-semibold text-base rounded-full border border-white hover:bg-primary hover:border-primary transition-colors duration-200 mt-2"
                    >
                        Hire Me
                    </button>
                </div>
            </div>


        </header>
    )
}

export default Navbar
