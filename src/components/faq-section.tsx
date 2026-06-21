import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FAQS } from '../mockData';

export default function FaqSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
        <section className="py-20 bg-[#ffffff]" id="faq">
          <div className="max-w-3xl mx-auto px-6 md:px-10 w-full">
            <span className="text-sm font-bold text-[#0d9488] bg-[#f0fdfa]/60 px-4 py-1.5 rounded-full block w-fit mx-auto uppercase tracking-wide mb-3">Common Queries</span>
            <h2 className="text-3xl font-extrabold text-[#0b1c30] text-center mb-12 tracking-tight">Frequently Asked Questions</h2>
            
            <div className="space-y-4">
              {FAQS.map((faq, i) => (
                <div key={i} className="border border-[#c2c6d4]/40 rounded-xl overflow-hidden bg-white shadow-xs">
                  <button 
                    className="w-full text-left px-6 py-4 flex justify-between items-center font-bold text-[#0b1c30] hover:bg-[#f0fdfa]/40 transition-colors focus:outline-none cursor-pointer" 
                    onClick={() => toggleFaq(i)}
                  >
                    {faq.question}
                    {openFaqIndex === i ? (
                      <ChevronUp className="w-5 h-5 text-[#0d9488] flex-shrink-0" strokeWidth={2.5} />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#727784] flex-shrink-0" strokeWidth={2} />
                    )}
                  </button>
                  <AnimatePresence initial={false}>
                    {openFaqIndex === i && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-2 text-[#424752] text-sm md:text-base border-t border-[#c2c6d4]/20 bg-[#f0fdfa]/20 leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>
  );
}

