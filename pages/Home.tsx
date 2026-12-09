import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useInView, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  ShieldCheck,
  MapPin,
  ArrowRight,
  Star,
  Users,
  Map,
  Phone,
  ChevronRight,
  ChevronDown,
  HeartHandshake,
  Key,
  Plane,
  Building2,
  Clock,
  Quote,
  Award,
  Car,
  MessageCircle,
  Sparkles,
  IndianRupee,
  RefreshCw,
  Navigation,
  CheckCircle2,
  Calendar,
} from 'lucide-react';
import { storageService } from '../services/storageService';
import { CONTACT_INFO, HERO_IMAGE_URL } from '../constants';
import { Vehicle, Review } from '../types';
import VehicleCard from '../components/VehicleCard';
import { usePageMeta } from '../hooks/usePageMeta';

const H1_WORDS = ['Taxi', 'Service', '&', 'Car', 'Rental', 'in', 'Giridih', '–', 'Arihant', 'Cabs'];

const MARQUEE_ITEMS = [
  { label: 'Giridih to Parasnath', icon: Building2 },
  { label: 'Airport Pickup & Drop', icon: Plane },
  { label: 'Wedding Cars', icon: HeartHandshake },
  { label: 'Outstation Trips', icon: Map },
  { label: '24/7 Service', icon: Clock },
  { label: 'City Taxi Giridih', icon: MapPin },
  { label: 'Verified AC Fleet', icon: ShieldCheck },
];

const SERVICES = [
  {
    title: 'City Taxi',
    icon: MapPin,
    desc: 'Swift local city rides across Giridih with Maruti Suzuki Baleno & Swift Dzire. Hourly packages available for markets, offices, and family visits.',
    span: 'md:col-span-4',
    dark: true,
  },
  {
    title: 'Airport Pickup & Drop',
    icon: Plane,
    desc: 'Punctual airport pickup and drop for Ranchi Birsa Munda Airport and nearby railway stations.',
    span: 'md:col-span-2',
    dark: false,
  },
  {
    title: 'Parasnath Pilgrimage',
    icon: Building2,
    desc: 'Comfortable spiritual journeys to Parasnath Shikharji, Deoghar Baidyanath Dham, Gaya, and Varanasi.',
    span: 'md:col-span-2',
    dark: false,
  },
  {
    title: 'Outstation',
    icon: Map,
    desc: 'Safe inter-city travel to Dhanbad, Ranchi, Deoghar, Hazaribagh, Patna, and Kolkata with experienced local highway drivers.',
    span: 'md:col-span-4',
    dark: true,
  },
  {
    title: 'Wedding Cars',
    icon: HeartHandshake,
    desc: 'Decorated luxury cars and spacious 17-seater Force Travellers for weddings and family celebrations.',
    span: 'md:col-span-3',
    dark: false,
  },
  {
    title: 'Car Rental',
    icon: Key,
    desc: 'Flexible chauffeur-driven or self-drive car rentals from our verified AC fleet across Jharkhand.',
    span: 'md:col-span-3',
    dark: false,
  },
];

const POPULAR_ROUTES = [
  {
    from: 'Giridih',
    to: 'Parasnath',
    note: 'Shikharji pilgrimage & scenic hill trips',
    fareLabel: 'Call for fare',
  },
  {
    from: 'Giridih',
    to: 'Dhanbad',
    note: 'Inter-city & railway station transfers',
    fareLabel: 'Call for fare',
  },
  {
    from: 'Giridih',
    to: 'Deoghar',
    note: 'Baidyanath Dham & family yatras',
    fareLabel: 'Call for fare',
  },
  {
    from: 'Giridih',
    to: 'Ranchi',
    note: 'Birsa Munda Airport & capital city drops',
    fareLabel: 'Call for fare',
  },
  {
    from: 'Giridih',
    to: 'Hazaribagh',
    note: 'Business & family outstation travel',
    fareLabel: 'Call for fare',
  },
  {
    from: 'Giridih',
    to: 'Kolkata',
    note: 'Long-distance highway journeys',
    fareLabel: 'Call for fare',
  },
];

const WHY_CHOOSE_US = [
  {
    title: '24/7 Availability',
    desc: 'Round-the-clock cab dispatch and phone support across Giridih, day or night.',
    icon: Clock,
  },
  {
    title: 'Verified Drivers',
    desc: 'Courteous, experienced local drivers who know Jharkhand highways and temple routes.',
    icon: ShieldCheck,
  },
  {
    title: 'Clean, Sanitized Cars',
    desc: 'Every AC hatchback, sedan, SUV, and Force Traveller is cleaned and inspected before pickup.',
    icon: Sparkles,
  },
  {
    title: 'Transparent Pricing',
    desc: 'Clear per-km vehicle rates shared upfront with direct owner-operated accountability.',
    icon: IndianRupee,
  },
  {
    title: 'On-Time Pickup',
    desc: 'Dependable doorstep, railway station, and Ranchi airport pickups without delays.',
    icon: CheckCircle2,
  },
  {
    title: 'Easy Cancellation',
    desc: 'Track your live booking status and cancel online anytime using your Booking ID.',
    icon: RefreshCw,
  },
];

const FAQS = [
  {
    question: 'How do I book a cab in Giridih?',
    answer:
      'You can book online in under a minute on our Book a Ride page by entering your pickup point, destination, travel date, and preferred vehicle. For instant phone booking, call Arihant Cabs directly at +91 79798 52978.',
  },
  {
    question: 'What is the fare from Giridih to Parasnath?',
    answer:
      'Fares from Giridih to Parasnath depend on the car type you choose (such as Baleno, Swift Dzire, Ertiga, Innova Crysta, Scorpio, or Force Traveller) and your trip duration. Please call +91 79798 52978 or book online for the exact quote.',
  },
  {
    question: 'Do you provide airport pickup and drop?',
    answer:
      'Yes, Arihant Cabs provides reliable, on-time airport pickup and drop services between Giridih and Ranchi Birsa Munda Airport, as well as transfers to nearby railway stations.',
  },
  {
    question: 'Can I book a car for a wedding in Giridih?',
    answer:
      'Yes, we offer decorated wedding cars and spacious 17-seater Force Travellers with professional chauffeurs for weddings and family events in Giridih and nearby towns.',
  },
  {
    question: 'Are your cabs available at night?',
    answer:
      'Yes, Arihant Cabs operates 24 hours a day, 7 days a week. Whether you need a late-night arrival pickup or an early-morning departure, you can book online or call +91 79798 52978 anytime.',
  },
  {
    question: 'How can I track my booking?',
    answer:
      'Once you submit a reservation, you receive a unique Booking ID. Simply visit our Track Your Ride page and enter that Booking ID to view real-time confirmation status or cancel your request if plans change.',
  },
];

interface CountUpStatProps {
  target: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sublabel: string;
  staticDisplay?: string;
}

const CountUpStat: React.FC<CountUpStatProps> = ({
  target,
  decimals = 0,
  suffix = '',
  label,
  sublabel,
  staticDisplay,
}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [value, setValue] = React.useState(0);

  React.useEffect(() => {
    if (!inView || staticDisplay) return;
    let rafId = 0;
    const duration = 1100;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, staticDisplay]);

  const formatted = staticDisplay
    ? staticDisplay
    : `${decimals > 0 ? value.toFixed(decimals) : Math.round(value)}${suffix}`;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="text-center sm:text-left px-4 py-3 sm:px-8"
    >
      <p className="font-display text-5xl sm:text-6xl font-black gold-gradient-text tracking-tight tabular-nums leading-none">
        {formatted}
      </p>
      <p className="font-display text-base sm:text-lg font-bold text-white mt-3">
        {label}
      </p>
      <p className="text-xs sm:text-sm text-slate-400 mt-1">{sublabel}</p>
    </motion.div>
  );
};

interface BentoServiceCardProps {
  service: (typeof SERVICES)[number];
  idx: number;
}

const BentoServiceCard: React.FC<BentoServiceCardProps> = ({ service, idx }) => {
  const Icon = service.icon;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className={`${service.span} group relative rounded-[1.75rem] p-[1px] transition-all duration-300 ${
        service.dark
          ? 'bg-gradient-to-br from-amber-400/35 via-white/10 to-white/5 hover:from-amber-400 hover:via-amber-500/40 hover:to-white/15 shadow-2xl shadow-slate-950/20'
          : 'bg-slate-200/90 hover:bg-gradient-to-br hover:from-amber-400 hover:via-amber-500/40 hover:to-slate-200 shadow-sm hover:shadow-xl hover:shadow-slate-900/10'
      }`}
    >
      <div
        onMouseMove={handleMouseMove}
        className={`bento-spotlight relative h-full rounded-[calc(1.75rem-1px)] p-7 sm:p-9 flex flex-col gap-5 overflow-hidden transition-colors ${
          service.dark ? 'bg-[#080D1A] luxury-grid-bg text-white' : 'bg-white text-slate-900'
        }`}
      >
        <div className="relative z-10 flex items-center justify-between">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all shadow-md ${
              service.dark
                ? 'bg-amber-400/15 text-amber-400 border border-amber-400/25 group-hover:bg-amber-400 group-hover:text-slate-950'
                : 'bg-[#080D1A] text-amber-400 group-hover:bg-amber-500 group-hover:text-slate-950'
            }`}
          >
            <Icon size={22} />
          </div>
          <span
            className={`font-display text-xs font-bold tabular-nums ${
              service.dark ? 'text-white/25' : 'text-slate-300'
            }`}
          >
            0{idx + 1}
          </span>
        </div>

        <div className="relative z-10 space-y-2.5">
          <h3
            className={`font-display text-2xl sm:text-[1.75rem] font-extrabold tracking-tight ${
              service.dark ? 'text-white' : 'text-slate-900'
            }`}
          >
            {service.title}
          </h3>
          <p
            className={`text-sm sm:text-base leading-relaxed max-w-xl ${
              service.dark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {service.desc}
          </p>
        </div>

        <div className="relative z-10 mt-auto pt-3">
          <Link
            to="/book"
            className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
              service.dark
                ? 'text-amber-400 hover:text-amber-300'
                : 'text-slate-900 group-hover:text-amber-600'
            }`}
          >
            <span>Book {service.title}</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

const Home: React.FC = () => {
  usePageMeta({
    title: 'Arihant Cabs Giridih | Taxi Service & Car Rental in Giridih',
    description:
      'Arihant Cabs Giridih offers trusted taxi service, car rental, outstation and pilgrimage trips. Call 7979852978 for instant booking.',
    robots: 'index, follow',
    canonicalPath: '/',
  });

  const navigate = useNavigate();
  const heroRef = React.useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroBgY = useTransform(heroScrollProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '14%']);
  const heroContentOpacity = useTransform(heroScrollProgress, [0, 0.85], [1, prefersReducedMotion ? 1 : 0.25]);

  const [vehicles, setVehicles] = React.useState<Vehicle[]>([]);
  const [reviews, setReviews] = React.useState<Review[]>([]);
  const [reviewsLoaded, setReviewsLoaded] = React.useState(false);
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);
  const [quickBook, setQuickBook] = React.useState({ pickup: '', drop: '', date: '' });

  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(
    'Hello Arihant Cabs Giridih, I would like to enquire about booking a cab.'
  )}`;

  React.useEffect(() => {
    const loadData = async () => {
      await storageService.init();
      const [vehicleData, reviewData] = await Promise.all([
        storageService.getVehicles(),
        storageService.getVisibleReviews(),
      ]);
      setVehicles(vehicleData);
      setReviews(reviewData);
      setReviewsLoaded(true);
    };
    loadData();
  }, []);

  const handleQuickBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/book');
  };

  return (
    <div className="bg-[#F8FAFC] overflow-x-hidden">
      {/* 1. ULTRA-CINEMATIC FULL-VIEWPORT HERO */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] flex flex-col justify-end lg:justify-center overflow-hidden bg-[#040812] pt-28 sm:pt-32 pb-8 sm:pb-12"
      >
        {/* Ultra-HD 2580x1440 Parasnath Mountain & Winding Highway Sunrise Backdrop */}
        <motion.div
          style={{ y: heroBgY }}
          className="absolute inset-0 z-0 overflow-hidden"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={HERO_IMAGE_URL}
            aria-label="Sunrise drone flight over lush green Parasnath hills, summit temples, and a winding mountain highway in Giridih, Jharkhand — Arihant Cabs"
            className="w-full h-full object-cover object-[64%_38%] sm:object-[58%_center] lg:object-center"
          >
            <source src="/videos/hero-mobile.mp4" type="video/mp4" media="(max-width: 640px)" />
            <source src="/videos/hero-desktop.mp4" type="video/mp4" />
          </video>

          {/* Crystal-clear directional scrim: protects white headline contrast on the left while leaving the right 60% mountain highway & sunrise completely sharp and unobstructed */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#040812]/82 via-[#040812]/32 via-42% to-transparent" />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#040812]/60 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050811] via-[#050811]/55 to-transparent" />
        </motion.div>

        {/* Subtle Architectural Letterbox Hairlines on Desktop */}
        <div
          aria-hidden="true"
          className="hidden xl:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[1380px] border-x border-white/[0.06] z-[1]"
        />

        <motion.div
          style={{ opacity: heroContentOpacity }}
          className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 w-full flex flex-col gap-9 lg:gap-12 my-auto"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl xl:max-w-[44rem] space-y-6 sm:space-y-7">
              {/* Editorial Gold Rule + Visible H1 Masked Word-by-Word Reveal */}
              <div className="flex items-center gap-3.5">
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="origin-left w-10 sm:w-12 h-[2px] bg-gradient-to-r from-amber-300 via-amber-400 to-amber-600 shrink-0 shadow-[0_0_16px_rgba(251,191,36,0.7)]"
                />
                <h1 className="font-display text-xs sm:text-sm md:text-[0.95rem] font-bold uppercase tracking-[0.18em] text-amber-300/95 flex flex-wrap gap-x-1.5 gap-y-0.5 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
                  {H1_WORDS.map((word, idx) => (
                    <span key={`${word}-${idx}`} className="inline-block overflow-hidden">
                      <motion.span
                        initial={{ opacity: 0, y: '100%' }}
                        animate={{ opacity: 1, y: '0%' }}
                        transition={{
                          duration: 0.52,
                          delay: 0.04 * idx,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="inline-block"
                      >
                        {word}
                      </motion.span>
                    </span>
                  ))}
                </h1>
              </div>

              {/* Monumental Masked Film-Title Display Headline */}
              <p className="font-display text-[3.25rem] sm:text-7xl lg:text-[6.75rem] xl:text-[7.5rem] font-black text-white leading-[0.88] tracking-[-0.035em] drop-shadow-[0_18px_42px_rgba(0,0,0,0.75)]">
                <span className="block overflow-hidden pb-1">
                  <span className="inline-flex flex-wrap gap-x-4 sm:gap-x-6">
                    {['GIRIDIH', 'TO'].map((word, idx) => (
                      <motion.span
                        key={word}
                        initial={{ opacity: 0, y: '105%' }}
                        animate={{ opacity: 1, y: '0%' }}
                        transition={{
                          duration: 0.72,
                          delay: 0.14 + idx * 0.1,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="inline-block"
                      >
                        {word}
                      </motion.span>
                    ))}
                  </span>
                </span>
                <span className="block overflow-hidden pb-2">
                  <motion.span
                    initial={{ opacity: 0, y: '105%' }}
                    animate={{ opacity: 1, y: '0%' }}
                    transition={{ duration: 0.78, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block gold-gradient-text italic pr-4"
                  >
                    ANYWHERE.
                  </motion.span>
                </span>
              </p>

              {/* Concise Editorial Value Proposition */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.58, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-base sm:text-lg md:text-[1.18rem] text-slate-200/95 max-w-xl font-medium leading-relaxed drop-shadow-[0_2px_16px_rgba(0,0,0,0.75)]"
              >
                Chauffeur-driven sedans, luxury 7-seaters, and Force Travellers. Trusted across Giridih for city rides, Ranchi Airport transfers, outstation highways, and Parasnath yatras.
              </motion.p>

              {/* Primary Action Row */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.54, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                <Link
                  to="/book"
                  className="group relative min-h-[54px] px-7 sm:px-8 py-3.5 bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:via-amber-300 hover:to-amber-400 text-slate-950 font-extrabold rounded-2xl btn-shadow inline-flex items-center justify-center gap-2.5 text-sm sm:text-base tracking-wide transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap overflow-hidden"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[1px] bg-white/70"
                  />
                  <span>Book a Cab</span>
                  <ChevronRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  aria-label={`Call Arihant Cabs Giridih for instant cab booking at ${CONTACT_INFO.phone}`}
                  className="min-h-[54px] px-6 py-3.5 bg-[#060B18]/65 hover:bg-white/15 backdrop-blur-xl border border-white/20 hover:border-amber-400/50 text-white font-bold rounded-2xl inline-flex items-center justify-center gap-2.5 text-sm sm:text-base transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap tabular-nums"
                >
                  <Phone size={17} className="text-amber-400" />
                  <span>Call Now</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Book a cab with Arihant Cabs Giridih on WhatsApp"
                  className="min-h-[54px] px-6 py-3.5 bg-[#060B18]/65 hover:bg-emerald-500/20 backdrop-blur-xl border border-white/20 hover:border-emerald-400/50 text-white font-bold rounded-2xl inline-flex items-center justify-center gap-2.5 text-sm sm:text-base transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <MessageCircle size={17} className="text-emerald-400" />
                  <span>WhatsApp</span>
                </a>
              </motion.div>

              {/* Editorial Smoked-Glass Trust Strip (Hairline Divided, Uncluttered) */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex flex-wrap items-center rounded-2xl bg-[#050811]/68 backdrop-blur-xl border border-white/12 divide-x divide-white/12 shadow-[0_12px_36px_-10px_rgba(0,0,0,0.7)] overflow-hidden"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2.5 text-white text-xs sm:text-sm font-semibold tabular-nums">
                  <Star size={14} className="text-amber-400 fill-amber-400 shrink-0" />
                  <span>4.9 Star Rating</span>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2.5 text-white text-xs sm:text-sm font-semibold tabular-nums">
                  <Users size={14} className="text-amber-400 shrink-0" />
                  <span>141+ Happy Customers</span>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2.5 text-white text-xs sm:text-sm font-semibold tabular-nums">
                  <Clock size={14} className="text-amber-400 shrink-0" />
                  <span>24/7 Service</span>
                </div>
              </motion.div>
            </div>

            {/* Minimal Right-Side Scroll Cue on Large Screens (Keeps SUV Completely Unobstructed) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.85 }}
              className="hidden lg:flex flex-col items-end gap-3 pb-2 shrink-0 select-none"
            >
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-slate-300/80 drop-shadow">
                Giridih · Jharkhand · 24/7
              </span>
              <div className="flex items-center gap-3 text-xs font-medium text-amber-300/90">
                <span className="tracking-widest uppercase text-[10px]">Scroll</span>
                <div className="w-[1px] h-10 bg-white/15 overflow-hidden relative">
                  <span className="absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-transparent via-amber-400 to-amber-300 animate-scroll-line" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* 2. ARCHITECTURAL SMOKED-GLASS QUICK-BOOK CONSOLE */}
          <motion.form
            onSubmit={handleQuickBookSubmit}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.68, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Quick cab booking shortcut"
            className="relative w-full rounded-[1.75rem] p-[1px] bg-gradient-to-r from-amber-400/50 via-white/20 to-amber-400/35 shadow-[0_36px_80px_-18px_rgba(0,0,0,0.92)]"
          >
            {/* Top champagne specular gleam */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-[1px] left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-amber-300/90 to-transparent"
            />
            <div className="w-full bg-[#050812]/80 backdrop-blur-2xl rounded-[calc(1.75rem-1px)] p-3 sm:p-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 sm:gap-3 items-center">
                <label className="lg:col-span-3 flex items-center gap-3.5 bg-white/[0.045] hover:bg-white/[0.08] border border-white/10 focus-within:border-amber-400/75 focus-within:bg-white/[0.08] rounded-2xl px-4 py-3.5 transition-all cursor-text">
                  <div className="w-9 h-9 rounded-xl bg-amber-400/12 border border-amber-400/20 flex items-center justify-center text-amber-400 shrink-0">
                    <MapPin size={17} />
                  </div>
                  <div className="w-full min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                      Pickup
                    </span>
                    <input
                      type="text"
                      value={quickBook.pickup}
                      onChange={(e) => setQuickBook({ ...quickBook, pickup: e.target.value })}
                      placeholder="Barmasia, Giridih"
                      className="w-full bg-transparent text-white placeholder-slate-400/80 text-sm font-semibold outline-none truncate"
                    />
                  </div>
                </label>

                <label className="lg:col-span-4 flex items-center gap-3.5 bg-white/[0.045] hover:bg-white/[0.08] border border-white/10 focus-within:border-amber-400/75 focus-within:bg-white/[0.08] rounded-2xl px-4 py-3.5 transition-all cursor-text">
                  <div className="w-9 h-9 rounded-xl bg-amber-400/12 border border-amber-400/20 flex items-center justify-center text-amber-400 shrink-0">
                    <Navigation size={17} />
                  </div>
                  <div className="w-full min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                      Drop Destination
                    </span>
                    <input
                      type="text"
                      value={quickBook.drop}
                      onChange={(e) => setQuickBook({ ...quickBook, drop: e.target.value })}
                      placeholder="Parasnath / Ranchi Airport"
                      className="w-full bg-transparent text-white placeholder-slate-400/80 text-sm font-semibold outline-none truncate"
                    />
                  </div>
                </label>

                <label className="lg:col-span-3 flex items-center gap-3.5 bg-white/[0.045] hover:bg-white/[0.08] border border-white/10 focus-within:border-amber-400/75 focus-within:bg-white/[0.08] rounded-2xl px-4 py-3.5 transition-all cursor-text">
                  <div className="w-9 h-9 rounded-xl bg-amber-400/12 border border-amber-400/20 flex items-center justify-center text-amber-400 shrink-0">
                    <Calendar size={17} />
                  </div>
                  <div className="w-full min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                      Travel Date
                    </span>
                    <input
                      type="date"
                      value={quickBook.date}
                      onChange={(e) => setQuickBook({ ...quickBook, date: e.target.value })}
                      className="w-full bg-transparent text-white text-sm font-semibold outline-none [color-scheme:dark]"
                    />
                  </div>
                </label>

                <div className="lg:col-span-2">
                  <button
                    type="submit"
                    className="group relative w-full min-h-[60px] px-5 py-3.5 bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:via-amber-300 hover:to-amber-400 text-slate-950 font-extrabold rounded-2xl text-sm tracking-wide inline-flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] whitespace-nowrap btn-shadow overflow-hidden"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[1px] bg-white/70"
                    />
                    <span>Book Now</span>
                    <ArrowRight size={17} className="group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </motion.form>
        </motion.div>
      </section>

      {/* 3. SCROLLING MARQUEE STRIP */}
      <div
        aria-label="Featured Arihant Cabs services"
        className="marquee-wrapper bg-[#050811] border-y border-amber-500/20 py-4 overflow-hidden select-none"
      >
        <div className="animate-marquee">
          {[0, 1].map((loopIndex) => (
            <div key={loopIndex} className="flex items-center shrink-0">
              {MARQUEE_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={`${loopIndex}-${idx}`}
                    className="flex items-center gap-3 px-6 sm:px-8 text-amber-300/95 font-display text-sm sm:text-base font-bold tracking-wide whitespace-nowrap"
                  >
                    <Icon size={15} className="text-amber-400 shrink-0" />
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="ml-4 sm:ml-6 text-amber-500/35">
                      •
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* 5. HIGH-CONTRAST BENTO SERVICES GRID */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-20 sm:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
              Our Services
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Tailored mobility for every journey from Giridih.
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              From executive city rides to outstation highways, weddings, and sacred Parasnath pilgrimage tours.
            </p>
          </div>
          <Link
            to="/book"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-200/90 hover:border-amber-400 text-sm font-bold text-slate-900 hover:text-amber-700 shadow-sm transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>Explore booking options</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-5 sm:gap-6">
          {SERVICES.map((service, idx) => (
            <BentoServiceCard key={service.title} service={service} idx={idx} />
          ))}
        </div>
      </section>

      {/* 4. ANIMATED STATS BAND (OBSIDIAN MIDNIGHT) */}
      <section
        aria-label="Arihant Cabs key numbers"
        className="relative bg-[#050811] luxury-grid-bg border-y border-white/10 py-16 sm:py-24 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.12),transparent_65%)] pointer-events-none"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-4 sm:gap-8 lg:divide-x lg:divide-white/10">
            <CountUpStat
              target={4.9}
              decimals={1}
              label="Star Rating"
              sublabel="Rated by Giridih travellers"
            />
            <CountUpStat
              target={141}
              suffix="+"
              label="Happy Customers"
              sublabel="Verified local & outstation rides"
            />
            <CountUpStat
              target={24}
              staticDisplay="24/7"
              label="Service Hours"
              sublabel="Day & night cab availability"
            />
            <CountUpStat
              target={6}
              suffix="+"
              label="Cars in Fleet"
              sublabel="Hatchbacks, sedans, SUVs & van"
            />
          </div>
        </div>
      </section>

      {/* 7. VISUAL JOURNEY ROUTES SECTION */}
      <section className="bg-white border-b border-slate-200/80 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
                Popular Routes
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Direct outstation &amp; pilgrimage routes.
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                Seamless door-to-door highway rides from Giridih with seasoned local drivers.
              </p>
            </div>
            <a
              href={`tel:${CONTACT_INFO.phone}`}
              aria-label={`Call ${CONTACT_INFO.phone} for route fare details`}
              className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-amber-600 transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone size={16} className="text-amber-600" />
              <span>Call {CONTACT_INFO.phone} for custom routes</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {POPULAR_ROUTES.map((route, idx) => (
              <motion.div
                key={`${route.from}-${route.to}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  to="/book"
                  aria-label={`Book a cab from ${route.from} to ${route.to}`}
                  className="group flex flex-col justify-between bg-[#F8FAFC] hover:bg-[#080D1A] p-6 sm:p-7 rounded-[1.75rem] border border-slate-200/90 hover:border-amber-400/50 shadow-sm hover:shadow-2xl hover:shadow-slate-950/20 transition-all duration-300 h-full"
                >
                  {/* Visual Journey Dotted Path */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-amber-500 ring-4 ring-amber-500/20 shrink-0" />
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 group-hover:text-slate-300 transition-colors">
                          {route.from}
                        </span>
                      </div>

                      <div className="flex-1 flex items-center px-2">
                        <div className="w-full border-t-2 border-dashed border-amber-400/75 relative flex items-center justify-center">
                          <span className="bg-[#F8FAFC] group-hover:bg-[#080D1A] px-2 text-amber-600 group-hover:text-amber-400 transition-colors">
                            <Car size={15} className="group-hover:translate-x-0.5 transition-transform" />
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <MapPin size={15} className="text-slate-900 group-hover:text-amber-400 transition-colors shrink-0" />
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-900 group-hover:text-white transition-colors">
                          {route.to}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-display text-2xl font-extrabold text-slate-900 group-hover:text-white tracking-tight transition-colors">
                      {route.from} <span className="text-amber-500">to</span> {route.to}
                    </h3>
                    <p className="text-sm text-slate-600 group-hover:text-slate-400 mt-1.5 transition-colors">
                      {route.note}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-200/80 group-hover:border-white/10 transition-colors">
                    <span className="text-xs font-bold text-amber-700 group-hover:text-amber-400 tracking-wide transition-colors">
                      {route.fareLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 group-hover:text-white transition-colors">
                      <span>Book Route</span>
                      <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform text-amber-500" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OBSIDIAN FLEET SHOWROOM */}
      <section className="relative bg-[#050811] luxury-grid-bg py-20 sm:py-28 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[820px] h-[340px] rounded-full bg-amber-500/12 blur-[140px] pointer-events-none"
        />
        <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-8 mb-12 sm:mb-16">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                Our Verified Fleet
              </p>
              <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight">
                Executive AC cars for every group size.
              </h2>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                Spotless interiors, verified maintenance, and transparent per-km pricing across Giridih and Jharkhand.
              </p>
            </div>
            <Link
              to="/book"
              className="px-7 py-3.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-extrabold rounded-2xl btn-shadow transition-all text-sm tracking-wide inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>Book Online Now</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {vehicles.map((v) => (
              <VehicleCard key={v.id} vehicle={v} darkSurface />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-20 sm:py-28">
        <div className="max-w-2xl space-y-3 mb-12 sm:mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
            Why Choose Arihant Cabs
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Built on safety, punctuality, and local trust.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="bg-white p-7 sm:p-8 rounded-[1.75rem] border border-slate-200/80 shadow-sm hover:shadow-lg hover:border-amber-300 transition-all space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-[#080D1A] text-amber-400 flex items-center justify-center shadow-sm">
                    <Icon size={20} />
                  </div>
                  <span className="font-display text-xs font-bold text-slate-300 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-xl font-bold text-slate-900">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* VISIONARY / FOUNDER SECTION (EDITORIAL FLAGSHIP FRAMING) */}
      <section className="relative bg-[#080D1A] text-white border-y border-white/10 py-20 sm:py-28 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-amber-500/[0.08] blur-[140px] pointer-events-none"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative flex flex-col items-center"
            >
              <div className="relative h-[380px] sm:h-[490px] w-full flex items-end justify-center bg-gradient-to-b from-amber-500/15 via-slate-900 to-[#050811] rounded-[2rem] border border-white/12 overflow-hidden px-6 pt-8 shadow-2xl">
                <img
                  src="https://res.cloudinary.com/dwf8i4pmn/image/upload/v1766754134/Gemini_Generated_Image_xi6vnaxi6vnaxi6v-removebg-preview_hveqya.png"
                  referrerPolicy="no-referrer"
                  className="relative z-10 h-full w-auto object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)]"
                  alt={`${CONTACT_INFO.owner}, Founder and Managing Head of Arihant Cabs Giridih`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="w-[90%] -mt-9 relative z-20 bg-[#050811]/95 backdrop-blur-xl p-6 sm:p-7 rounded-2xl shadow-2xl border border-amber-400/25 text-center space-y-1">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                  Founder &amp; Managing Head
                </p>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {CONTACT_INFO.owner}
                </p>
                <p className="text-xs font-medium text-slate-400">
                  Direct Ownership · Personal Commitment · Arihant Fleet Owner
                </p>
              </div>
            </motion.div>

            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                  The Visionary
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                  Guiding values behind every ride.
                </h2>
                <div className="relative pt-2">
                  <Quote className="text-amber-400/25 w-11 h-11 mb-2" />
                  <p className="text-lg sm:text-2xl text-slate-200 font-medium leading-relaxed italic">
                    "At Arihant Cabs, every journey is a relationship of trust. We bridge distances with safety and unmatched commitment."
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:gap-5 pt-2">
                {[
                  { label: 'Reliability', icon: Clock },
                  { label: 'Elite Fleet', icon: Car },
                  { label: 'Integrity', icon: Award },
                  { label: 'Native Roots', icon: Users },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3.5 bg-white/[0.04] border border-white/10 rounded-2xl p-3.5"
                    >
                      <div className="w-10 h-10 bg-amber-400/15 text-amber-400 border border-amber-400/25 rounded-xl flex items-center justify-center shrink-0">
                        <Icon size={18} />
                      </div>
                      <span className="font-display font-bold text-white text-sm">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. PREMIUM REVIEWS SECTION (REAL SUPABASE REVIEWS ONLY) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-20 sm:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
              Customer Reviews
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Rated 4.9 stars by 141+ travellers in Giridih.
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Verified experiences shared directly by our passengers.
            </p>
          </div>
          <Link
            to="/reviews"
            className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-slate-200/90 hover:border-amber-400 text-slate-900 font-bold text-sm rounded-xl shadow-sm transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>All Reviews &amp; Write a Review</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {!reviewsLoaded ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="bg-white p-8 rounded-3xl border border-slate-200/80 h-56 animate-pulse"
              />
            ))}
          </div>
        ) : reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {reviews.slice(0, 6).map((r, idx) => (
              <motion.article
                key={r.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="relative bg-white p-8 rounded-[1.75rem] border border-slate-200/80 shadow-[0_14px_40px_-14px_rgba(15,23,42,0.12)] hover:shadow-[0_24px_50px_-14px_rgba(15,23,42,0.18)] transition-shadow flex flex-col gap-5 overflow-hidden"
              >
                <Quote
                  aria-hidden="true"
                  size={88}
                  className="absolute -top-2 -right-2 text-amber-500/[0.08] pointer-events-none"
                />

                <div className="relative z-10 flex items-center justify-between gap-3">
                  <div
                    className="flex gap-1 text-amber-500"
                    aria-label={`${r.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={i < r.rating ? 'fill-current' : 'text-slate-200'}
                      />
                    ))}
                  </div>
                  <time className="text-xs font-medium text-slate-400 tabular-nums">
                    {new Date(r.created_at).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </time>
                </div>

                <p className="relative z-10 text-slate-700 text-sm sm:text-base leading-relaxed italic flex-grow">
                  "{r.comment}"
                </p>

                <div className="relative z-10 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <p className="font-display font-extrabold text-slate-900 text-sm">
                    {r.customer_name}
                  </p>
                  <span className="text-[11px] font-semibold text-amber-700">
                    Verified Rider
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="relative bg-white p-8 sm:p-12 rounded-[1.75rem] border border-slate-200/80 shadow-[0_14px_40px_-14px_rgba(15,23,42,0.10)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 overflow-hidden">
            <Quote
              aria-hidden="true"
              size={116}
              className="absolute -top-4 right-6 text-amber-500/[0.07] pointer-events-none"
            />
            <div className="relative z-10 space-y-2.5 max-w-xl">
              <div className="flex items-center gap-1 text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} className="fill-current" />
                ))}
              </div>
              <h3 className="font-display text-2xl font-extrabold text-slate-900">
                Travelled with Arihant Cabs recently?
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Visit our customer reviews page to share your experience and help other travellers in Giridih book with confidence.
              </p>
            </div>
            <Link
              to="/reviews"
              className="relative z-10 px-6 py-3.5 bg-[#080D1A] hover:bg-amber-500 hover:text-slate-950 text-white font-bold text-sm rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              Share Your Review
            </Link>
          </div>
        )}
      </section>

      {/* FAQ SECTION */}
      <section className="bg-white border-y border-slate-200/80 py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <div className="text-center space-y-3 mb-12 sm:mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
              Frequently Asked Questions
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Common questions about booking a cab in Giridih.
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl border overflow-hidden transition-colors ${
                    isOpen
                      ? 'bg-[#080D1A] border-amber-400/40 text-white shadow-xl shadow-slate-950/15'
                      : 'bg-[#F8FAFC] border-slate-200/90 text-slate-900 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    className="w-full px-5 sm:px-7 py-5 text-left flex items-center justify-between gap-4 transition-colors"
                  >
                    <h3
                      className={`font-display text-base sm:text-lg font-bold ${
                        isOpen ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {faq.question}
                    </h3>
                    <ChevronDown
                      size={20}
                      className={`shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-amber-400' : 'text-amber-600'
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${idx}`}
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <p className="px-5 sm:px-7 pb-6 text-sm sm:text-base text-slate-300 leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CONVERSION CTA */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-20 sm:py-28">
        <div className="relative bg-[#050811] luxury-grid-bg rounded-[2rem] sm:rounded-[2.75rem] px-6 sm:px-14 py-16 sm:py-24 text-center space-y-8 overflow-hidden border border-white/12 shadow-[0_32px_80px_-20px_rgba(5,8,17,0.65)]">
          <div
            aria-hidden="true"
            className="absolute -bottom-28 left-1/2 -translate-x-1/2 w-[620px] h-[280px] rounded-full bg-amber-500/18 blur-[120px] pointer-events-none"
          />
          <div className="relative z-10 space-y-3 max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-400">
              24/7 Priority Booking
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight">
              Ready for the <span className="gold-gradient-text italic">road?</span>
            </h2>
            <p className="text-slate-300 text-base sm:text-lg">
              Reserve your AC cab online in seconds or speak directly with our Giridih dispatch team.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/book"
              className="w-full sm:w-auto min-h-[54px] px-9 py-4 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-extrabold rounded-2xl btn-shadow text-base tracking-wide inline-flex items-center justify-center gap-2 transition-all whitespace-nowrap"
            >
              <span>Book My Journey</span>
              <ArrowRight size={18} />
            </Link>
            <a
              href={`tel:${CONTACT_INFO.phone}`}
              aria-label={`Call Arihant Cabs Giridih 24/7 booking helpline at ${CONTACT_INFO.phone}`}
              className="w-full sm:w-auto min-h-[54px] px-8 py-4 bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-white font-bold rounded-2xl text-base inline-flex items-center justify-center gap-2.5 transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone size={18} className="text-amber-400" />
              <span>{CONTACT_INFO.phone}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
