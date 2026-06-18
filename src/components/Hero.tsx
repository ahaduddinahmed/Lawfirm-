import { motion } from 'motion/react';
import { ShieldCheck, ArrowRight, Phone } from 'lucide-react';
import heroBackground from '../assets/images/hero_background_law_1781781312973.jpg';

interface HeroProps {
  onLearnMoreClick: () => void;
  onPhoneClick: () => void;
}

export default function Hero({ onLearnMoreClick, onPhoneClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-navy-950"
    >
      {/* Background Image with Rich Dark Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBackground}
          alt="Suddy's Law Associates Office"
          className="w-full h-full object-cover scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/85 to-navy-950/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-black/40" />
      </div>

      {/* Decorative ambient light or subtle grid path */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500/10 rounded-full filter blur-3xl" />

      {/* Hero Core Content - Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 flex flex-col justify-center text-left">
        {/* Short Legal Vibe Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 text-gold-300 font-mono text-xs sm:text-sm tracking-widest font-semibold mb-6"
        >
          <ShieldCheck className="h-4 w-4 text-gold-400" />
          <span>ESTABLISHED TRUST & PROFESSIONAL INTEGRITY</span>
        </motion.div>

        {/* Big Premium Serif Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight max-w-3xl"
        >
          Top-notch <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-200 via-gold-300 to-gold-400 font-serif drop-shadow-sm">
            legal services
          </span>
        </motion.h1>

        {/* Supporting description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 font-sans text-base sm:text-lg lg:text-xl text-gray-300 max-w-xl leading-relaxed font-light"
        >
          We take pride in helping people from all walks of life achieve the justice and peace they deserve.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-10 flex flex-wrap gap-4 items-center"
        >
          <button
            onClick={onLearnMoreClick}
            className="group relative bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-600 hover:to-gold-500 text-navy-950 px-8 py-3.5 rounded text-xs font-bold tracking-widest transition-all shadow-xl hover:shadow-gold-500/15 focus:outline-none focus:ring-2 focus:ring-gold-300"
          >
            LEARN MORE
            <motion.span
              className="inline-block ml-1.5 transition-transform group-hover:translate-x-1"
              style={{ display: 'inline-block' }}
            >
              ➔
            </motion.span>
          </button>

          <button
            onClick={onPhoneClick}
            className="flex items-center gap-2 border border-gold-300/30 hover:border-gold-300 bg-white/5 hover:bg-white/10 text-gold-200 px-8 py-3.5 rounded text-xs font-bold tracking-widest transition-all"
          >
            SCHEDULE CALL
            <ArrowRight className="h-3.5 w-3.5 ml-1" />
          </button>
        </motion.div>
      </div>

      {/* Floating Action Phone Button (Bottom Right) from mockup */}
      <motion.button
        onClick={onPhoneClick}
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40 bg-gradient-to-br from-gold-400 to-gold-500 hover:from-gold-500 hover:to-gold-600 text-navy-950 p-4 sm:p-5 rounded-full shadow-2xl flex items-center justify-center transition-all animate-bounce focus:outline-none"
        style={{ animationDuration: '3s' }}
        id="floating-phone-action-btn"
        aria-label="Call office"
      >
        <Phone className="h-5 sm:h-6 sm:w-6 w-5 fill-navy-950" />
      </motion.button>

      {/* Nice bottom transition wave/angle for separation */}
      <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-navy-900 to-transparent pointer-events-none" />
    </section>
  );
}
