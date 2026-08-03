import { AnimatePresence } from 'framer-motion';
import { CartHeader } from '@/components/Cart/CartHeader';
import { DeliveryAddress } from '@/components/Cart/DeliveryAddress';
import { CartItem } from '@/components/Cart/CartItem';
import { RecommendedAddOns } from '@/components/Cart/RecommendedAddOns';
import { CouponList } from '@/components/Cart/CouponList';
import { DeliveryOptions } from '@/components/Cart/DeliveryOptions';
import { PaymentPreview } from '@/components/Cart/PaymentPreview';
import { OrderSummary } from '@/components/Cart/OrderSummary';
import { DeliveryTimeline } from '@/components/Cart/DeliveryTimeline';
import { StickyCheckoutBar } from '@/components/Cart/StickyCheckoutBar';
import { EmptyCart } from '@/components/Cart/EmptyCart';
import { CartSkeleton } from '@/components/Cart/CartSkeleton';
import { 
  MOCK_CART_ITEMS, 
  MOCK_COUPONS, 
  MOCK_DELIVERY_OPTIONS, 
  type CartItemType 
} from '@/data/cartMockData';
import * as React from 'react';

export function CartPage() {
  const [isLoading, setIsLoading] = React.useState(true);
  const [items, setItems] = React.useState<CartItemType[]>(MOCK_CART_ITEMS);
  const [appliedCouponId, setAppliedCouponId] = React.useState<string | null>(null);
  const [selectedDeliveryId, setSelectedDeliveryId] = React.useState<string>(MOCK_DELIVERY_OPTIONS[0].id);

  // Simulate network loading
  React.useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleUpdateQuantity = (id: string, newQuantity: number) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, quantity: newQuantity } : item));
  };

  const handleRemove = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const handleClear = () => {
    setItems([]);
  };

  if (isLoading) {
    return <CartSkeleton />;
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <CartHeader totalItems={0} onClear={handleClear} />
        <EmptyCart />
      </div>
    );
  }

  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  
  // Calculate discount
  let discount = 0;
  if (appliedCouponId) {
    const coupon = MOCK_COUPONS.find(c => c.id === appliedCouponId);
    if (coupon) {
      if (coupon.minOrder && subtotal < coupon.minOrder) {
        // Automatically remove if condition not met (simplified)
        setAppliedCouponId(null);
      } else {
        discount = coupon.type === 'percentage' 
          ? subtotal * coupon.discountAmount 
          : Math.min(coupon.discountAmount, subtotal);
      }
    }
  }

  const deliveryFee = MOCK_DELIVERY_OPTIONS.find(d => d.id === selectedDeliveryId)?.cost || 0;
  const taxes = subtotal * 0.08; // 8% tax
  const grandTotal = subtotal - discount + deliveryFee + taxes;

  const totalItemsCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="relative min-h-screen bg-background pb-32">
      <CartHeader totalItems={totalItemsCount} onClear={handleClear} />
      
      <main className="flex flex-col mx-auto max-w-(--container-page)">
        <DeliveryAddress />
        
        <div className="px-4 py-4 flex flex-col">
          <AnimatePresence mode="popLayout">
            {items.map(item => (
              <CartItem 
                key={item.id} 
                item={item} 
                onUpdateQuantity={handleUpdateQuantity} 
                onRemove={handleRemove} 
              />
            ))}
          </AnimatePresence>
        </div>

        <RecommendedAddOns />
        
        <CouponList 
          coupons={MOCK_COUPONS}
          appliedCouponId={appliedCouponId}
          onApply={setAppliedCouponId}
          onRemove={() => setAppliedCouponId(null)}
        />
        
        <DeliveryOptions 
          options={MOCK_DELIVERY_OPTIONS}
          selectedOptionId={selectedDeliveryId}
          onSelect={setSelectedDeliveryId}
        />
        
        <PaymentPreview />
        
        <OrderSummary 
          subtotal={subtotal}
          discount={discount}
          deliveryFee={deliveryFee}
          taxes={taxes}
          grandTotal={grandTotal}
        />
        
        <DeliveryTimeline />
      </main>

      <StickyCheckoutBar totalItems={totalItemsCount} grandTotal={grandTotal} />
    </div>
  );
}
