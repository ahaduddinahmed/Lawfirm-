import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';
import { Testimonial } from '../types';
import bgImage from '../assets/images/hero_background_law_1781781312973.jpg';

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      name: 'Hannah Morales',
      text: 'Their attention to detail and commitment to achieving the best outcome exceeded my expectations. Highly recommended.',
      role: 'Business Owner'
    },
    {
      name: 'Teddy Yuhui',
      text: 'Outstanding legal support and clear communication throughout my case. I always felt informed and well represented.',
      role: 'Private Client'
    },
    {
      name: 'Lorna Alvarado',
      text: 'Professional, responsive, and highly knowledgeable. The team guided me through every step of the legal process with confidence.',
      role: 'Tech Executive'
    }
  ];

  return (
    <section className="relative py-24 lg:py-28 bg-navy-950 overflow-hidden">
      {/* Background Image with Navy Translucent Mask */}
      <div className="absolute inset-0 z-0">
        <img
          src={bgImage}
          alt="Refined law context"
          className="w-full h-full object-cover select-none pointer-events-none opacity-40 filter scale-102 blur-[2px]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/95 via-navy-950/85 to-navy-950/98" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-1.5"
          >
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
            ))}
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight"
          >
            Feedback from <span className="text-gold-300 font-serif">Clients</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-serif text-gold-200/85 text-base sm:text-lg italic"
          >
            Why you should hire our firm.
          </motion.p>
        </div>

        {/* Testimonials Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((entry, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="relative p-8 rounded bg-navy-900/60 backdrop-blur-md border border-gold-300/30 flex flex-col justify-between shadow-2xl group transition-all"
            >
              {/* Gold light bar */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-gold-400/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Quote Icon decorative */}
              <div className="absolute -top-3.5 -right-3.5 p-2 rounded-full bg-navy-950 border border-gold-300/20 text-gold-400/40 opacity-40 group-hover:opacity-100 transition-all duration-300 group-hover:-translate-x-1">
                <Quote className="h-5 w-5" />
              </div>

              {/* Main Text content */}
              <div className="space-y-4">
                <p className="font-sans text-gray-300 leading-relaxed text-sm lg:text-[15px] italic font-light">
                  "{entry.text}"
                </p>
              </div>

              {/* Author name display */}
              <div className="mt-8 pt-6 border-t border-navy-800/80">
                <h4 className="font-serif text-base font-medium text-gold-300 tracking-wide">
                  - {entry.name}
                </h4>
                {entry.role && (
                  <span className="block text-[11px] font-mono tracking-widest text-gray-400 uppercase mt-1">
                    {entry.role}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
