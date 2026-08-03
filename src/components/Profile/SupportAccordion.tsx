import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageSquare } from 'lucide-react';
import { MOCK_SUPPORT_FAQS } from '@/data/profileMockData';
import { Button } from '@/components/ui/button';
import * as React from 'react';

export function SupportAccordion() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="px-4 py-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-bold text-xl">Help & Support</h3>
      </div>

      <div className="flex flex-col gap-2 rounded-2xl bg-card border border-border/50 p-2 shadow-sm mb-4">
        {MOCK_SUPPORT_FAQS.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={i} className="rounded-xl overflow-hidden bg-background border border-border/50">
              <button
                onClick={() => toggle(i)}
                className="flex w-full items-center justify-between p-4 text-left hover:bg-secondary/50 transition-colors"
              >
                <span className="font-bold text-sm">{faq.question}</span>
                <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
                  <ChevronDown className="size-5 text-muted-foreground" />
                </motion.div>
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 pt-0 text-sm text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <Button className="w-full h-14 rounded-full bg-secondary text-foreground hover:bg-secondary/80 font-bold text-lg">
        <MessageSquare className="size-5 mr-2" />
        Live Chat Support
      </Button>
    </div>
  );
}
