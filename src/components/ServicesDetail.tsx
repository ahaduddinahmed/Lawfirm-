import { motion } from 'motion/react';
import { Award, FileText, CheckCircle2 } from 'lucide-react';
import servicesImage from '../assets/images/scales_and_gavel_1781781347940.jpg';

export default function ServicesDetail() {
  const serviceBullets = [
    {
      title: 'Commercial & Personal Counsel',
      desc: 'Add as many bullets as you need. We specialize in comprehensive agreement drafting, policy structure reviews, and private negotiations.'
    },
    {
      title: 'Responsive Litigation Support',
      desc: 'Add as many bullets as you need. Our team provides state and federal court trial representation, file audits, and aggressive risk containment.'
    },
    {
      title: 'Dispute & Mediation Framework',
      desc: 'Add as many bullets as you need. Fast, cost-efficient dispute resolution processes designed to avoid lengthy courtroom disruptions.'
    }
  ];

  return (
    <section id="services" className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Services Graphic/Scales Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-sm sm:max-w-md">
              {/* Outer decorative ring */}
              <div className="absolute inset-0 bg-gradient-to-tr from-gold-300 to-gold-100 rounded-full blur-[80px] opacity-20 pointer-events-none" />
              
              <div className="relative rounded overflow-hidden shadow-2xl border-2 border-gold-200">
                <img
                  src={servicesImage}
                  alt="Legal services scales and gavel"
                  className="w-full h-auto object-cover aspect-square transform hover:scale-102 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Quality seal decoration as per architectural honesty */}
                <div className="absolute top-4 left-4 bg-navy-950/90 text-gold-200 px-4 py-2.5 rounded text-xs tracking-widest font-mono flex items-center gap-2 border border-gold-300/20 shadow-md">
                  <Award className="h-4 w-4 text-gold-400" />
                  <span>PREMIUM COUNSEL</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Services Copy & Bullet List */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-2">
              <span className="block font-mono text-xs text-gold-600 font-semibold uppercase tracking-widest">
                WHAT WE RETRIEVE
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-navy-900 leading-tight">
                Our Services
              </h2>
            </div>

            <div className="h-1 w-20 bg-gold-400 rounded" />

            <p className="font-sans text-gray-600 text-sm sm:text-base leading-relaxed">
              Share your services or specializations here, then list them down as bullet points for mobile-friendly easy reading.
            </p>

            {/* Custom stylized layout list nodes */}
            <div className="space-y-6 pt-4">
              {serviceBullets.map((bullet, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ x: 4 }}
                  className="flex gap-4 items-start p-4 rounded-lg hover:bg-gold-50/50 transition-colors"
                >
                  {/* Styled Gold/Paper Icon Indicator */}
                  <div className="flex-shrink-0 p-3 bg-gold-100 text-gold-700 rounded-lg shadow-sm border border-gold-200">
                    <FileText className="h-5 w-5" />
                  </div>
                  
                  {/* Description Box */}
                  <div className="space-y-1">
                    <h3 className="font-sans text-sm sm:text-base font-semibold text-navy-900 flex items-center gap-2">
                      {bullet.title}
                      <CheckCircle2 className="h-3.5 w-3.5 text-gold-500 fill-gold-50 mt-0.5" />
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed">
                      {bullet.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
