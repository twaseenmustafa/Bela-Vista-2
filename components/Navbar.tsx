import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../constants';
import Button from './Button';
import { AnimatePresence, motion } from 'framer-motion';

interface NavbarProps {
  currentView?: string;
}

const Navbar: React.FC<NavbarProps> = ({ currentView = 'home' }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isMobileMenuOpen]);

  const isLightPage = currentView === 'experience';

  const navBackground = isScrolled 
    ? 'bg-white/90 backdrop-blur-md shadow-sm' 
    : 'bg-transparent';

  // Always dark text on mobile menu button if background is white, otherwise white
  const textColor = (isScrolled || isLightPage) ? 'text-navy' : 'text-white';

  const handleNavigation = (view: string) => {
    const event = new CustomEvent('app-navigate', { detail: { view } });
    window.dispatchEvent(event);
  };

  const triggerScroll = (targetId?: string) => {
     const event = new CustomEvent('lenis-scroll', { detail: { targetId } });
     window.dispatchEvent(event);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();

    // Handle Views
    if (href === '#gallery') {
        if (currentView !== 'gallery') handleNavigation('gallery');
        return;
    }
    if (href === '#experience') {
        if (currentView !== 'experience') handleNavigation('experience');
        return;
    }
    if (href === '#rooms') {
        if (currentView !== 'rooms') handleNavigation('rooms');
        return;
    }

    // Handle Anchors on Home
    if (currentView !== 'home') {
        handleNavigation('home');
        setTimeout(() => {
            const id = href.replace('#', '');
            triggerScroll(id);
        }, 100);
    } else {
        const id = href.replace('#', '');
        triggerScroll(id);
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      if (currentView !== 'home') {
          handleNavigation('home');
      } else {
          triggerScroll(); // Top
      }
  };

  return (
    <nav className={`fixed top-0 w-full z-[60] transition-all duration-500 ${navBackground}`}>
      <div className="container mx-auto px-6 h-20 md:h-24 flex items-center justify-between">
        
        {/* Left: Logo */}
        <div className="flex-1 flex justify-start items-center">
          <a 
            href="/" 
            onClick={handleLogoClick}
            className={`font-serif text-xl md:text-2xl tracking-widest font-semibold whitespace-nowrap ${textColor} transition-colors duration-300 -ml-2 md:-ml-3 leading-none pb-1 relative z-[70]`}
          >
            Bela Vista
          </a>
        </div>

        {/* Center: Desktop Links */}
        <div className="hidden md:flex flex-1 items-center justify-center space-x-12 shrink-0">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => handleNavClick(e, link.href)}
              className={`text-xs uppercase tracking-[0.2em] font-medium hover:text-gold transition-colors duration-300 ${textColor}`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right: CTA (Custom 3D Button) */}
        <div className="hidden md:flex flex-1 justify-end items-center">
            {/* Custom 3D Button Implementation */}
            <button 
                onClick={() => console.log('Book clicked')}
                className="group relative border-none bg-navy rounded-xl cursor-pointer outline-none font-bold text-sm"
            >
                <span className="block box-border border-2 border-navy rounded-xl px-6 py-2.5 bg-gold text-navy transform -translate-y-1 transition-transform duration-100 ease-out group-hover:-translate-y-1.5 group-active:translate-y-0 uppercase tracking-widest text-[11px] font-bold">
                    Book Now
                </span>
            </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden flex-1 justify-end items-center">
          <button 
            className={`${textColor} transition-colors duration-300 relative z-[70]`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? (
                <X size={28} className="text-white" /> // Always white when menu is open
            ) : (
                <Menu size={28} />
            )}
          </button>
        </div>
      </div>

      {/* Full Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: '0%' }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-navy z-[65] flex flex-col justify-center items-center h-screen md:hidden"
          >
            <div className="flex flex-col space-y-8 text-center">
              {NAV_LINKS.map((link, i) => (
                <motion.a 
                  key={link.name} 
                  href={link.href} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + (i * 0.1), duration: 0.5 }}
                  className="text-white font-serif text-3xl font-light hover:text-gold transition-colors"
                  onClick={(e) => {
                      setIsMobileMenuOpen(false);
                      handleNavClick(e, link.href);
                  }}
                >
                  {link.name}
                </motion.a>
              ))}
              
              <motion.div 
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ delay: 0.6 }}
                 className="pt-8"
              >
                 <Button onClick={() => setIsMobileMenuOpen(false)}>Check Availability</Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;