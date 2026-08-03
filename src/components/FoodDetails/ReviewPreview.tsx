import { motion } from 'framer-motion';
import { Star, ChevronRight } from 'lucide-react';
import type { Review } from '@/data/foodDetailsMockData';
import { Button } from '@/components/ui/button';

interface ReviewPreviewProps {
  reviews: Review[];
  rating: number;
  count: number;
  distribution: { [key: number]: number };
}

/**
 * ReviewPreview — Compact preview of food reviews.
 */
export function ReviewPreview({ reviews, rating, count, distribution }: ReviewPreviewProps) {
  if (!reviews || reviews.length === 0) return null;

  return (
    <div className="flex flex-col gap-6 px-6 py-6 border-t border-border/50 pb-32">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-xl font-bold text-foreground">Reviews</h3>
        <Button variant="link" className="text-primary px-0">
          See all {count} <ChevronRight className="ml-1 size-4" />
        </Button>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex flex-col items-center">
          <span className="font-display text-5xl font-extrabold text-foreground">{rating}</span>
          <div className="flex items-center gap-0.5 mt-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className={`size-3 ${star <= Math.round(rating) ? 'fill-highlight text-highlight' : 'text-muted-foreground/30'}`} />
            ))}
          </div>
        </div>

        <div className="flex flex-1 flex-col-reverse gap-1">
          {[1, 2, 3, 4, 5].map(star => {
            const val = distribution[star] || 0;
            const percent = count > 0 ? (val / count) * 100 : 0;
            return (
              <div key={star} className="flex items-center gap-2">
                <span className="text-xs font-medium w-2">{star}</span>
                <div className="flex-1 h-1.5 rounded-full bg-secondary overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${percent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="h-full bg-highlight rounded-full"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-4 mt-2">
        {reviews.slice(0, 2).map((review) => (
          <div key={review.id} className="flex flex-col gap-2 rounded-2xl bg-secondary/20 p-4 border border-border/50">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-foreground">{review.name}</span>
              <span className="text-xs text-muted-foreground">{review.date}</span>
            </div>
            <div className="flex items-center gap-0.5 mb-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className={`size-3 ${star <= review.rating ? 'fill-highlight text-highlight' : 'text-muted-foreground/30'}`} />
              ))}
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{review.text}</p>
            {review.image && (
              <div className="mt-2 h-20 w-20 rounded-lg overflow-hidden border border-border">
                <img src={review.image} alt="Review" className="h-full w-full object-cover" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
