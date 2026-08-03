import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X, Check } from 'lucide-react';
import * as React from 'react';
import { Button } from '@/components/ui/button';

interface AdvancedFiltersProps {
  isOpen: boolean;
  onClose: () => void;
}

const CATEGORIES = ['All', 'Pizza', 'Burger', 'Healthy', 'Sushi', 'Dessert'];
const SORT_OPTIONS = ['Recommended', 'Rating', 'Delivery Time', 'Distance'];

export function AdvancedFilters({ isOpen, onClose }: AdvancedFiltersProps) {
  const [selectedCat, setSelectedCat] = React.useState('All');
  const [selectedSort, setSelectedSort] = React.useState('Recommended');
  const [vegOnly, setVegOnly] = React.useState(false);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          {/* Bottom Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-x-0 bottom-0 z-50 rounded-t-3xl bg-background shadow-2xl max-h-[85vh] overflow-y-auto"
          >
            <div className="sticky top-0 bg-background/80 backdrop-blur-md z-10 px-6 py-4 flex items-center justify-between border-b border-border/50">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="size-5" />
                <h3 className="font-display font-bold text-xl">Filters</h3>
              </div>
              <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
                <X className="size-5" />
              </Button>
            </div>

            <div className="p-6 flex flex-col gap-8 pb-32">
              
              {/* Categories */}
              <section>
                <h4 className="font-bold mb-3 text-sm text-muted-foreground uppercase tracking-wider">Category</h4>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCat(cat)}
                      className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                        selectedCat === cat 
                          ? 'bg-primary text-primary-foreground shadow-md scale-105'
                          : 'bg-secondary text-foreground hover:bg-secondary/80'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </section>

              {/* Sort Options */}
              <section>
                <h4 className="font-bold mb-3 text-sm text-muted-foreground uppercase tracking-wider">Sort By</h4>
                <div className="flex flex-wrap gap-2">
                  {SORT_OPTIONS.map(sort => (
                    <button
                      key={sort}
                      onClick={() => setSelectedSort(sort)}
                      className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                        selectedSort === sort 
                          ? 'bg-foreground text-background shadow-md'
                          : 'bg-transparent border border-border text-foreground hover:bg-secondary'
                      }`}
                    >
                      {sort}
                    </button>
                  ))}
                </div>
              </section>

              {/* Toggles */}
              <section className="flex flex-col gap-4">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-secondary/50">
                  <div>
                    <h4 className="font-bold">Veg Only</h4>
                    <p className="text-xs text-muted-foreground">Only show vegetarian options</p>
                  </div>
                  <button 
                    onClick={() => setVegOnly(!vegOnly)}
                    className={`relative h-8 w-14 rounded-full transition-colors ${vegOnly ? 'bg-primary' : 'bg-muted'}`}
                  >
                    <motion.div 
                      layout
                      className="absolute top-1 bottom-1 h-6 w-6 rounded-full bg-white shadow-sm flex items-center justify-center"
                      style={{ left: vegOnly ? 'calc(100% - 28px)' : '4px' }}
                    >
                      {vegOnly && <Check className="size-3 text-primary" />}
                    </motion.div>
                  </button>
                </div>
              </section>

              {/* Price Range Slider (UI Only Representation) */}
              <section>
                <h4 className="font-bold mb-3 text-sm text-muted-foreground uppercase tracking-wider">Price Range</h4>
                <div className="px-2">
                  <div className="h-2 w-full bg-secondary rounded-full overflow-hidden relative">
                    <div className="absolute left-[20%] right-[30%] h-full bg-primary" />
                  </div>
                  <div className="flex justify-between mt-2 text-sm font-medium text-muted-foreground">
                    <span>$10</span>
                    <span>$50+</span>
                  </div>
                </div>
              </section>

            </div>

            {/* Floating Action Button */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent pt-8">
              <Button onClick={onClose} className="w-full h-14 rounded-full text-lg font-bold shadow-xl shadow-primary/20">
                Apply Filters
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
