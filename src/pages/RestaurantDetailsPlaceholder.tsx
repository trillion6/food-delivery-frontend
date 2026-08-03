import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Construction, Star } from 'lucide-react';
import { usePageTitle } from '@/hooks/usePageTitle';
import { getRestaurantById } from '@/data/restaurants';
import { Button } from '@/components/ui/button';
import { fadeIn, fadeUp, staggerContainer } from '@/constants/design-system';

/**
 * RestaurantDetailsPlaceholder — landing route for `/restaurants/:id`.
 *
 * The Restaurant Listing experience is complete; details are deliberately
 * NOT built. This lightweight placeholder confirms routing works and
 * shows which restaurant was clicked, with an honest "coming soon" note.
 */
export default function RestaurantDetailsPlaceholder() {
  usePageTitle('Restaurant');
  const { id } = useParams<{ id: string }>();
  const restaurant = id ? getRestaurantById(id) : undefined;

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="mx-auto flex min-h-dvh w-full max-w-(--container-page) flex-col items-center justify-center gap-6 px-4 py-16 text-center"
    >
      <motion.div variants={fadeUp}>
        <Button
          asChild
          variant="ghost"
          className="mb-4"
        >
          <Link to="/restaurants">
            <ArrowLeft className="size-4" aria-hidden />
            Back to restaurants
          </Link>
        </Button>
      </motion.div>

      <motion.div
        variants={fadeIn}
        className="flex size-20 items-center justify-center rounded-3xl bg-primary-soft text-4xl shadow-lg"
        aria-hidden
      >
        {restaurant?.logo ?? '🍽️'}
      </motion.div>

      <motion.div variants={fadeUp} className="max-w-md">
        <h1 className="font-display text-2xl font-bold text-foreground">
          {restaurant?.name ?? 'Restaurant'}
        </h1>
        {restaurant && (
          <p className="mt-1 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1 font-semibold text-foreground">
              <Star className="size-4 fill-amber-400 text-amber-400" aria-hidden />
              {restaurant.rating.toFixed(1)}
            </span>
            {restaurant.cuisine.join(' · ')} · {restaurant.deliveryTime} min
          </p>
        )}
      </motion.div>

      <motion.div
        variants={fadeUp}
        className="glass flex max-w-md items-center gap-3 rounded-2xl border px-5 py-4 text-left"
      >
        <Construction className="size-6 shrink-0 text-primary" aria-hidden />
        <div>
          <p className="font-semibold text-foreground">Restaurant details coming soon</p>
          <p className="text-sm text-muted-foreground">
            The menu, reviews and ordering flow are part of a future milestone.
            Your favorites are saved already.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
