import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Search } from 'lucide-react';
import { CONTACT_INFO, LOGO_URL } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const darkModeNav = isHome && !scrolled;

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  React.useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Book', path: '/book' },
    { name: 'Track', path: '/track' },
    { name: 'Reviews', path: '/reviews' },
  ];

  const handleNavClick = (targetPath: string) => {
    setIsOpen(false);
    if (location.pathname === targetPath) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] px-3 sm:px-6 pt-3 sm:pt-4 transition-all duration-300">
      <nav aria-label="Primary navigation" className="max-w-7xl mx-auto">
        <div
          className={`rounded-2xl border transition-all duration-300 px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-6 ${
            darkModeNav
              ? 'bg-[#050811]/60 backdrop-blur-xl border-white/12 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.65)]'
              : 'bg-white/92 backdrop-blur-xl border-slate-200/90 shadow-lg shadow-slate-950/5'
          }`}
        >
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            onClick={() => handleNavClick('/')}
            aria-label="Arihant Cabs Giridih Home"
            className="flex items-center gap-3 group shrink-0 cursor-pointer"
          >
            <div
              className={`w-9 h-9 rounded-xl overflow-hidden border bg-white shrink-0 transition-colors ${
                darkModeNav ? 'border-amber-400/40' : 'border-slate-200/90'
              }`}
            >
              <img
                src={LOGO_URL}
                alt="Arihant Cabs Giridih taxi service and car rental logo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <span
              className={`font-display text-lg sm:text-xl font-extrabold tracking-tight transition-colors whitespace-nowrap shrink-0 ${
                darkModeNav
                  ? 'text-white group-hover:text-amber-300'
                  : 'text-slate-900 group-hover:text-amber-600'
              }`}
            >
              Arihant <span className={darkModeNav ? 'text-amber-400' : 'text-amber-600'}>Cabs</span>
            </span>
          </Link>

          {/* Zone 2: Primary Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => handleNavClick(link.path)}
                  className={`relative py-1.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    darkModeNav
                      ? isActive
                        ? 'text-white'
                        : 'text-slate-300 hover:text-white'
                      : isActive
                        ? 'text-slate-950'
                        : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-gradient-to-r from-amber-300 via-amber-500 to-amber-600 rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Zone 3: Primary Action */}
          <div className="hidden md:flex items-center shrink-0">
            <a
              href={`tel:${CONTACT_INFO.phone}`}
              aria-label={`Call Arihant Cabs Giridih at ${CONTACT_INFO.phone}`}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold tracking-wide transition-all whitespace-nowrap shrink-0 ${
                darkModeNav
                  ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 hover:from-amber-300 hover:to-amber-400 shadow-lg shadow-amber-500/25'
                  : 'bg-[#0B1120] text-white hover:bg-amber-500 hover:text-slate-950'
              }`}
            >
              <Phone size={14} className={darkModeNav ? 'text-slate-950' : 'text-amber-400'} />
              <span>Call Now</span>
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="md:hidden flex items-center gap-2 shrink-0">
            <Link
              to="/track"
              onClick={() => handleNavClick('/track')}
              aria-label="Track your cab booking"
              className={`w-10 h-10 flex items-center justify-center rounded-xl transition-colors ${
                darkModeNav
                  ? 'bg-white/10 text-white border border-white/15'
                  : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
              }`}
            >
              <Search size={17} />
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              className={`w-10 h-10 flex items-center justify-center rounded-xl border transition-colors ${
                darkModeNav
                  ? 'bg-amber-500 text-slate-950 border-amber-400'
                  : 'bg-slate-900/5 text-slate-900 border-slate-200/80'
              }`}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-[4.5rem] left-3 right-3 sm:left-6 sm:right-6 md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="bg-[#080D1A]/95 backdrop-blur-2xl rounded-2xl shadow-2xl p-3 flex flex-col gap-1 border border-white/15"
            >
              {links.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => handleNavClick(link.path)}
                    className={`px-4 py-3.5 rounded-xl font-bold text-sm transition-colors ${
                      isActive
                        ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950'
                        : 'text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
