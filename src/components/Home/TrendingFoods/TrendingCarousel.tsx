import { TRENDING_FOODS } from '@/data/homeMockData';
import { FoodCard } from '../FoodCard/FoodCard';

/**
 * TrendingCarousel — Horizontal scrolling list of FoodCards.
 */
export function TrendingCarousel() {
  return (
    <div className="flex w-full gap-4 overflow-x-auto px-4 pb-8 pt-2 scrollbar-hide sm:px-6">
      {TRENDING_FOODS.map((food, index) => (
        <FoodCard key={food.id || index} food={food} />
      ))}
      
      {/* Spacer for the end of the scroll */}
      <div className="w-4 shrink-0 sm:w-6" />
    </div>
  );
}
