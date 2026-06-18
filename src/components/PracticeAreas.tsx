import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scale, ShieldAlert, Award, ChevronDown, ChevronUp } from 'lucide-react';
import { PracticeArea } from '../types';

export default function PracticeAreas() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const practiceList: PracticeArea[] = [
    {
      id: 'general-counsel',
      title: 'General Counsel',
      body: "What's special about your services or offerings? Give your audience a reason to choose you over your competition. Cite it above, then flesh it out here."
    },
    {
      id: 'civil-litigation',
      title: 'Civil Litigation',
      body: "What's special about your services or offerings? Give your audience a reason to choose you over your competition. Cite it above, then flesh it out here."
    },
    {
      id: 'dispute-resolution',
      title: 'Dispute Resolution',
      body: "What's special about your services or offerings? Give your audience a reason to choose you over your competition. Cite it above, then flesh it out here."
    }
  ];

  // Expanded supplementary facts to enrich engagement
  const detailedFacts: Record<string, string[]> = {
    'general-counsel': [
      'Strategic corporate risk mitigation and board consultation',
      'Employment contracts, structural governance, and compliance audit',
      'Ongoing regulatory filings and general transactional legal support'
    ],
    'civil-litigation': [
      'Breach of contract claims and commercial representation',
      'Asset recovery, fraud investigation, and general liability counsel',
      'Complete pre-trial filing preparation and aggressive courtroom trial representation'
    ],
    'dispute-resolution': [
      'Private mediation and binding arbitration advocacy',
      'Structured negotiation to avoid prolonged risk exposure',
      'Settlement structuring and post-settlement implementation support'
    ]
  };

  const getIcon = (id: string) => {
    switch (id) {
      case 'general-counsel':
        return <Award className="h-6 w-6 text-navy-900" />;
      case 'civil-litigation':
        return <Scale className="h-6 w-6 text-navy-900" />;
      case 'dispute-resolution':
        return <ShieldAlert className="h-6 w-6 text-navy-900" />;
      default:
        return <Scale className="h-6 w-6 text-navy-900" />;
    }
  };

  const toggleExpand = (id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-navy-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="mb-14 sm:mb-18 text-left max-w-2xl">
          <span className="block font-mono text-xs text-gold-600 font-semibold uppercase tracking-widest mb-2">
            OFFERING EXPERTISE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-navy-900 leading-tight">
            Our Main Practices
          </h2>
          <div className="h-1 w-16 bg-gold-400 rounded mt-4" />
        </div>

        {/* 3 Sand-Gold Rectangular Blocks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {practiceList.map((area, index) => {
            const isExpanded = expandedId === area.id;
            return (
              <motion.div
                key={area.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex flex-col justify-between p-8 bg-gradient-to-br from-gold-100 to-gold-200/90 hover:from-gold-200/80 hover:to-gold-300/90 rounded text-navy-950 shadow-md hover:shadow-lg transition-all border border-gold-300/20 cursor-pointer"
                onClick={() => toggleExpand(area.id)}
              >
                <div className="space-y-6">
                  {/* Icon & Title Row */}
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-neutral-100/70 rounded-full shadow-inner">
                      {getIcon(area.id)}
                    </div>
                    <span className="font-mono text-[10px] tracking-wider text-navy-800 font-bold uppercase">
                      0{index + 1} / PRACTICE
                    </span>
                  </div>

                  {/* Practice Main Name */}
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-navy-950">
                    {area.title}
                  </h3>

                  {/* Body Text */}
                  <p className="font-sans text-navy-900/85 leading-relaxed text-sm pr-1">
                    {area.body}
                  </p>

                  {/* Extra lists shown when clicked on */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden border-t border-navy-950/10 pt-4 mt-4 space-y-2.5"
                      >
                        <h4 className="text-xs font-bold tracking-wider text-navy-950 uppercase">
                          Key Capabilities:
                        </h4>
                        <ul className="space-y-2">
                          {detailedFacts[area.id].map((fact, keyIdx) => (
                            <li key={keyIdx} className="flex gap-2 items-start text-xs text-navy-900 leading-relaxed font-medium">
                              <span className="text-navy-900 mt-1">✦</span>
                              <span>{fact}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Micro Action Button Bar */}
                <div className="mt-8 pt-4 border-t border-navy-950/10 flex justify-between items-center text-xs text-navy-950 font-bold hover:text-navy-800 transition-colors">
                  <span className="uppercase tracking-widest font-mono">
                    {isExpanded ? 'Collapse Info' : 'Explore scope'}
                  </span>
                  <div className="p-1 rounded-full bg-navy-950 text-gold-200 transition-transform">
                    {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
