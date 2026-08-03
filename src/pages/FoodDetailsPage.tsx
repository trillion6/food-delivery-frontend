import { FoodHero } from '@/components/FoodDetails/FoodHero';
import { FoodInfo } from '@/components/FoodDetails/FoodInfo';
import { Customization } from '@/components/FoodDetails/Customization';
import { QuantitySelector } from '@/components/FoodDetails/QuantitySelector';
import { IngredientChips } from '@/components/FoodDetails/IngredientChips';
import { NutritionCards } from '@/components/FoodDetails/NutritionCards';
import { AllergenBadges } from '@/components/FoodDetails/AllergenBadges';
import { ChefNote } from '@/components/FoodDetails/ChefNote';
import { AddOnCarousel } from '@/components/FoodDetails/AddOnCarousel';
import { RelatedFoods } from '@/components/FoodDetails/RelatedFoods';
import { ReviewPreview } from '@/components/FoodDetails/ReviewPreview';
import { StickyPurchaseBar } from '@/components/FoodDetails/StickyPurchaseBar';
import { FoodSkeleton } from '@/components/FoodDetails/FoodSkeleton';
import { getFoodDetail } from '@/data/foodDetailsMockData';
import { useParams } from 'react-router-dom';
import * as React from 'react';

/**
 * FoodDetailsPage — The premium food details experience.
 */
export function FoodDetailsPage() {
  const { id } = useParams();
  const [isLoading, setIsLoading] = React.useState(true);
  const [quantity, setQuantity] = React.useState(1);
  const food = getFoodDetail(id);

  // Simulate network loading
  React.useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [id]);

  if (isLoading || !food) {
    return <FoodSkeleton />;
  }

  // A very basic calculation for total price: (basePrice) * quantity
  // In a real app, this would also add selected customization option prices.
  const basePrice = food.discountPrice || food.price;
  const totalPrice = basePrice * quantity;

  return (
    <div className="relative min-h-screen bg-background pb-32">
      <FoodHero images={food.images} />
      
      <main className="flex flex-col mx-auto max-w-(--container-page)">
        <FoodInfo food={food} />
        
        <Customization groups={food.customizations} />
        
        <QuantitySelector quantity={quantity} setQuantity={setQuantity} />
        
        <IngredientChips ingredients={food.ingredients} />
        
        <NutritionCards nutrition={food.nutrition} />
        
        <AllergenBadges allergens={food.allergens} />
        
        <ChefNote note={food.chefNote} />
        
        <AddOnCarousel addOns={food.addOns} />
        
        <RelatedFoods relatedFoods={food.relatedFoods} />
        
        <ReviewPreview 
          reviews={food.reviews} 
          rating={food.rating} 
          count={food.reviewsCount} 
          distribution={food.ratingDistribution} 
        />
      </main>

      <StickyPurchaseBar quantity={quantity} totalPrice={totalPrice} />
    </div>
  );
}
