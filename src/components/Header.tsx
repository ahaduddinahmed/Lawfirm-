import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scale, Menu, X, PhoneCall } from 'lucide-react';

interface HeaderProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ onNavClick, activeSection }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'HOME', target: 'home' },
    { label: 'ABOUT US', target: 'about' },
    { label: 'SERVICES', target: 'services' },
    { label: 'CONTACT', target: 'contact' }
  ];

  const handleLinkClick = (id: string) => {
    onNavClick(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy-950/95 backdrop-blur-md shadow-lg border-b border-navy-800/50 py-3'
          : 'bg-gradient-to-b from-black/85 to-transparent py-5 lg:py-7'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Brand */}
          <button
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
            id="header-brand-logo"
          >
            <div className="bg-gradient-to-br from-gold-300 to-gold-500 text-navy-950 p-2 rounded-md shadow-md transition-transform group-hover:scale-105">
              <Scale className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <div>
              <span className="block font-serif text-lg sm:text-xl font-bold tracking-widest text-gold-200 group-hover:text-gold-100 transition-colors">
                SUDDY'S LAW
              </span>
              <span className="block font-sans text-[9px] sm:text-[10px] tracking-widest text-gray-300 font-semibold -mt-1 group-hover:text-white transition-colors">
                ASSOCIATES
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
            <ul className="flex items-center gap-8 h-full">
              {navItems.map((item) => (
                <li key={item.target}>
                  <button
                    onClick={() => handleLinkClick(item.target)}
                    className="relative py-2 text-xs font-semibold tracking-widest transition-colors focus:outline-none cursor-pointer"
                    style={{
                      color: activeSection === item.target ? 'var(--color-gold-300)' : '#d1d5db'
                    }}
                  >
                    <span className="hover:text-gold-200 transition-colors">
                      {item.label}
                    </span>
                    {activeSection === item.target && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-0 w-full h-[2px] bg-gold-400"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                </li>
              ))}
            </ul>

            {/* Accent Consultation Button */}
            <button
              onClick={() => handleLinkClick('contact')}
              className="flex items-center gap-2 bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-600 hover:to-gold-500 text-navy-950 text-xs font-semibold tracking-wider px-4 sm:px-5 py-2.5 rounded shadow-lg transition-all transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-gold-300"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              BOOK CONSULTATION
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={() => handleLinkClick('contact')}
              className="bg-gold-500 text-navy-950 p-2 rounded shadow-md sm:hidden"
              aria-label="Book appointment"
            >
              <PhoneCall className="h-4 w-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-300 hover:text-white p-2 transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-navy-950/98 border-t border-navy-900 overflow-hidden shadow-2xl"
          >
            <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 space-y-4">
              <ul className="space-y-4">
                {navItems.map((item) => (
                  <li key={item.target}>
                    <button
                      onClick={() => handleLinkClick(item.target)}
                      className="block w-full py-2.5 text-left text-sm font-semibold tracking-widest border-l-2 pl-3 focus:outline-none"
                      style={{
                        borderColor: activeSection === item.target ? 'var(--color-gold-400)' : 'transparent',
                        color: activeSection === item.target ? 'var(--color-gold-300)' : '#d1d5db'
                      }}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-navy-800">
                <button
                  onClick={() => handleLinkClick('contact')}
                  className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-950 text-xs font-bold tracking-widest py-3 rounded shadow hover:bg-gold-500 transition-colors"
                >
                  <PhoneCall className="h-4 w-4" />
                  FREE CONSULTATION
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
