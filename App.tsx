import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.tsx';
import Home from './pages/Home.tsx';
import Booking from './pages/Booking.tsx';
import Success from './pages/Success.tsx';
import Reviews from './pages/Reviews.tsx';
import AdminDashboard from './pages/AdminDashboard.tsx';
import TrackBooking from './pages/TrackBooking.tsx';
import { storageService } from './services/storageService.ts';
import { MapPin, Phone, Instagram, User, Search, MessageCircle, CalendarCheck } from 'lucide-react';
import { CONTACT_INFO, LOGO_URL } from './constants.ts';

const ScrollToTop: React.FC = () => {
  const { pathname, key } = useLocation();
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, key]);
  return null;
};

const scrollToTopSmooth = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const MobileActionBar: React.FC = () => {
  const { pathname } = useLocation();
  if (pathname.startsWith('/admin')) return null;

  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(
    'Hello Arihant Cabs Giridih, I would like to book a cab.'
  )}`;

  return (
    <div
      role="region"
      aria-label="Quick booking actions"
      className="md:hidden fixed bottom-0 left-0 right-0 z-[90] bg-[#050811]/95 backdrop-blur-xl border-t border-white/12 shadow-[0_-10px_30px_-8px_rgba(0,0,0,0.55)] px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
    >
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        <a
          href={`tel:${CONTACT_INFO.phone}`}
          aria-label={`Call Arihant Cabs Giridih at ${CONTACT_INFO.phone}`}
          className="min-h-[44px] flex items-center justify-center gap-1.5 rounded-xl bg-white/10 border border-white/10 text-white font-bold text-xs tracking-wide active:scale-[0.98] transition-transform whitespace-nowrap"
        >
          <Phone size={15} className="text-amber-400 shrink-0" />
          <span>Call</span>
        </a>
        <Link
          to="/book"
          onClick={scrollToTopSmooth}
          aria-label="Book a cab online in Giridih"
          className="min-h-[44px] flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-extrabold text-xs tracking-wide shadow-lg shadow-amber-500/25 active:scale-[0.98] transition-transform whitespace-nowrap"
        >
          <CalendarCheck size={15} className="shrink-0" />
          <span>Book</span>
        </Link>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Arihant Cabs Giridih on WhatsApp"
          className="min-h-[44px] flex items-center justify-center gap-1.5 rounded-xl bg-white/10 border border-white/10 text-white font-bold text-xs tracking-wide active:scale-[0.98] transition-transform whitespace-nowrap"
        >
          <MessageCircle size={15} className="text-emerald-400 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  React.useEffect(() => {
    storageService.init();
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/book" element={<Booking />} />
            <Route path="/success" element={<Success />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/track" element={<TrackBooking />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        
        <footer className="relative bg-[#050811] text-slate-300 border-t border-white/10 pt-20 pb-28 md:pb-12 overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[680px] h-[180px] bg-amber-500/[0.06] blur-[120px] pointer-events-none"
          />
          <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-14">
              <div className="col-span-1 md:col-span-2 space-y-6">
                <Link
                  to="/"
                  onClick={scrollToTopSmooth}
                  aria-label="Arihant Cabs Giridih Home"
                  className="inline-flex items-center gap-3.5 group cursor-pointer"
                >
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-lg border border-amber-400/30 p-1.5 shrink-0 transition-transform group-hover:scale-105">
                    <img
                      src={LOGO_URL}
                      alt="Arihant Cabs Giridih taxi service and car rental logo"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display text-2xl font-extrabold tracking-tight text-white group-hover:text-amber-300 transition-colors">
                      Arihant <span className="text-amber-400">Cabs</span>
                    </span>
                    <span className="text-xs font-medium text-slate-400">Giridih, Jharkhand · Open 24/7</span>
                  </div>
                </Link>
                <div className="space-y-5">
                  <p className="text-slate-400 text-sm sm:text-base max-w-md leading-relaxed">
                    Owned &amp; Operated by <span className="text-white font-semibold">{CONTACT_INFO.owner}</span>. 
                    Serving Giridih and Jharkhand with safe, reliable taxi service and car rentals.
                  </p>
                  <div className="flex items-center gap-3">
                    <a
                      href={CONTACT_INFO.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Follow Arihant Cabs Giridih on Instagram"
                      className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:bg-white/10 transition-colors border border-white/10"
                    >
                      <Instagram size={18} />
                    </a>
                    <a
                      href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Message Arihant Cabs Giridih on WhatsApp"
                      className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:bg-white/10 transition-colors border border-white/10"
                    >
                      <MessageCircle size={18} />
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="space-y-5">
                <h2 className="font-display font-bold text-white text-sm tracking-wide">Quick Links</h2>
                <ul className="space-y-3 text-sm text-slate-400 font-medium">
                  <li>
                    <Link to="/" onClick={scrollToTopSmooth} className="hover:text-amber-400 transition-colors">Home</Link>
                  </li>
                  <li>
                    <Link to="/book" onClick={scrollToTopSmooth} className="hover:text-amber-400 transition-colors">Book a Ride</Link>
                  </li>
                  <li>
                    <Link to="/track" onClick={scrollToTopSmooth} className="hover:text-amber-400 transition-colors inline-flex items-center gap-2">
                      <Search size={14} className="text-amber-400/80" /> Track My Ride
                    </Link>
                  </li>
                  <li>
                    <Link to="/reviews" onClick={scrollToTopSmooth} className="hover:text-amber-400 transition-colors">Customer Reviews</Link>
                  </li>
                </ul>
              </div>

              <div className="space-y-5">
                <h2 className="font-display font-bold text-white text-sm tracking-wide">Get in Touch</h2>
                <ul className="space-y-3.5 text-sm text-slate-400 font-medium">
                  <li className="flex items-start gap-3">
                    <MapPin size={17} className="text-amber-400 shrink-0 mt-0.5" />
                    <span>{CONTACT_INFO.location}</span>
                  </li>
                  <li>
                    <a
                      href={`tel:${CONTACT_INFO.phone}`}
                      aria-label={`Call primary phone ${CONTACT_INFO.phone}`}
                      className="flex items-center gap-3 hover:text-amber-400 transition-colors tabular-nums text-white"
                    >
                      <Phone size={16} className="text-amber-400 shrink-0" />
                      <span>{CONTACT_INFO.phone}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${CONTACT_INFO.phone2}`}
                      aria-label={`Call alternate phone ${CONTACT_INFO.phone2}`}
                      className="flex items-center gap-3 hover:text-amber-400 transition-colors tabular-nums"
                    >
                      <Phone size={16} className="text-amber-400 shrink-0" />
                      <span>{CONTACT_INFO.phone2}</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-500">
              <p>© 2025 Arihant Cabs — {CONTACT_INFO.owner}. All Rights Reserved.</p>
              <Link to="/admin" onClick={scrollToTopSmooth} className="hover:text-amber-400 transition-colors inline-flex items-center gap-1.5">
                <User size={14} /> Admin Access
              </Link>
            </div>
          </div>
        </footer>

        <MobileActionBar />
      </div>
    </Router>
  );
};

export default App;
