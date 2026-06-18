import { motion } from 'motion/react';
import teamLawyersImage from '../assets/images/team_lawyers_1781781330593.jpg';

interface AboutCompanyProps {
  onContactClick: () => void;
}

export default function AboutCompany({ onContactClick }: AboutCompanyProps) {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-2">
              <span className="block font-mono text-xs text-gold-600 font-semibold uppercase tracking-widest">
                OUR METHODOLOGY
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-navy-900 leading-tight">
                How we deal with <br />
                <span className="text-gold-600 font-serif">the law</span>
              </h2>
            </div>

            <div className="h-1 w-20 bg-gold-400 rounded" />

            <p className="font-sans text-gray-600 leading-relaxed text-sm sm:text-base pr-4">
              Our clients' bottom line is our top priority. We are in constant communication with the people we serve and are committed to advancing the immediate needs and wants of our clients. Our team works around the clock to provide the necessary services and support that each client needs from us.
            </p>

            <p className="font-sans text-gray-500 leading-relaxed text-sm italic border-l-2 border-gold-300 pl-4 mt-4">
              "We believe that legal counsel is more than representation; it's a partnership geared toward securing peace of mind and just outcomes."
            </p>

            <div className="pt-4">
              <button
                onClick={onContactClick}
                className="bg-gold-500 hover:bg-gold-600 text-navy-950 font-bold tracking-widest text-xs px-8 py-4 rounded shadow-md hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-gold-300"
              >
                GET IN TOUCH
              </button>
            </div>
          </motion.div>

          {/* Right Image Column with Custom Frame and Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <div className="relative max-w-md w-full">
              {/* Gold backing accent frame */}
              <div className="absolute -inset-4 bg-gold-100 rounded-lg -rotate-2 z-0" />
              <div className="absolute -inset-2 bg-gold-200/40 rounded-lg rotate-1 z-0" />
              
              {/* Main Image container */}
              <div className="relative z-10 overflow-hidden rounded-lg shadow-xl aspect-[3/4] border-4 border-white bg-gray-100">
                <img
                  src={teamLawyersImage}
                  alt="Attorneys of Suddy's Law Associates"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Decorative Brand Tag on image corner */}
              <div className="absolute -bottom-4 -left-4 z-20 bg-navy-900 text-gold-100 px-5 py-4 rounded-lg shadow-2xl border border-navy-800">
                <span className="block text-xl font-bold font-serif text-gold-300">15+</span>
                <span className="block text-[10px] tracking-widest text-gray-300 uppercase font-semibold">
                  Years of Collective Practice
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
