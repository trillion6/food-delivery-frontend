import { motion } from 'framer-motion';
import { Star, ChevronRight } from 'lucide-react';
import { REVIEW_STATS, REVIEWS } from '@/data/restaurantDetailsMockData';
import { Button } from '@/components/ui/button';

/**
 * ReviewPreview — Only previews the reviews and stats.
 */
export function ReviewPreview() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className="mt-8 mb-12 px-4 sm:px-6 max-w-(--container-page) mx-auto w-full"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">Ratings & Reviews</h2>
        <Button variant="link" className="text-primary hover:text-primary/80 px-0">
          See all <ChevronRight className="ml-1 size-4" />
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Stats Column */}
        <div className="flex flex-col items-center justify-center shrink-0 w-full md:w-1/3 p-6 rounded-3xl bg-secondary/30 border border-border">
          <div className="flex items-end gap-1">
            <span className="font-display text-6xl font-extrabold text-foreground">{REVIEW_STATS.average}</span>
            <span className="text-xl font-bold text-muted-foreground pb-2">/ 5</span>
          </div>
          <div className="flex items-center gap-1 my-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className={`size-5 ${star <= Math.round(REVIEW_STATS.average) ? 'fill-highlight text-highlight' : 'text-muted-foreground/30'}`} />
            ))}
          </div>
          <span className="text-sm font-medium text-muted-foreground">Based on {REVIEW_STATS.total.toLocaleString()} ratings</span>
        </div>

        {/* Top Reviews Column */}
        <div className="flex flex-col gap-4 w-full">
          {REVIEWS.slice(0, 2).map((review) => (
            <div key={review.id} className="flex flex-col gap-2 p-4 rounded-2xl bg-card border border-border shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-bold text-foreground">{review.name}</span>
                <span className="text-xs text-muted-foreground">{review.date}</span>
              </div>
              <div className="flex items-center gap-0.5 mb-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className={`size-3 ${star <= review.rating ? 'fill-highlight text-highlight' : 'text-muted-foreground/30'}`} />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{review.text}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
