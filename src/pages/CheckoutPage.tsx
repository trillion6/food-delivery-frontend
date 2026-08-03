import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CheckoutStepper } from '@/components/Checkout/CheckoutStepper';
import { Step1Address } from '@/components/Checkout/Step1Address';
import { Step2Preferences } from '@/components/Checkout/Step2Preferences';
import { Step3Payment } from '@/components/Checkout/Step3Payment';
import { Step4Review } from '@/components/Checkout/Step4Review';
import { Step5Success } from '@/components/Checkout/Step5Success';
import { 
  MOCK_ADDRESSES, 
  MOCK_PAYMENT_METHODS, 
} from '@/data/checkoutMockData';
import { MOCK_CART_ITEMS, MOCK_DELIVERY_OPTIONS } from '@/data/cartMockData';
import * as React from 'react';

const STEPS = ['Address', 'Delivery', 'Payment', 'Review'];

export function CheckoutPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = React.useState(0);
  
  // Form State
  const [selectedAddressId, setSelectedAddressId] = React.useState(MOCK_ADDRESSES[0].id);
  const [selectedDeliveryId, setSelectedDeliveryId] = React.useState(MOCK_DELIVERY_OPTIONS[0].id);
  const [instructions, setInstructions] = React.useState('');
  const [isContactless, setIsContactless] = React.useState(false);
  const [selectedPaymentId, setSelectedPaymentId] = React.useState(MOCK_PAYMENT_METHODS[0].id);
  const [appliedPromoCode, setAppliedPromoCode] = React.useState<string | null>(null);
  const [selectedTip, setSelectedTip] = React.useState(0);
  const [isPlacingOrder, setIsPlacingOrder] = React.useState(false);

  // Derived Values
  const address = MOCK_ADDRESSES.find(a => a.id === selectedAddressId)!;
  const paymentMethod = MOCK_PAYMENT_METHODS.find(p => p.id === selectedPaymentId)!;
  const deliveryOption = MOCK_DELIVERY_OPTIONS.find(d => d.id === selectedDeliveryId)!;
  
  const subtotal = MOCK_CART_ITEMS.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const discount = appliedPromoCode ? (subtotal * 0.2) : 0; // Simple 20% discount logic
  const taxes = subtotal * 0.08;
  const grandTotal = subtotal - discount + deliveryOption.cost + taxes + selectedTip;

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    } else {
      navigate('/cart');
    }
  };

  const handlePlaceOrder = () => {
    setIsPlacingOrder(true);
    // Simulate network delay for placing order
    setTimeout(() => {
      setIsPlacingOrder(false);
      setCurrentStep(STEPS.length); // Move to success step (index 4)
    }, 2000);
  };

  const isSuccessScreen = currentStep === STEPS.length;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {!isSuccessScreen && (
        <header className="sticky top-0 z-50 flex flex-col border-b border-border/50 bg-background/80 pt-4 backdrop-blur-xl">
          <div className="flex items-center px-4 mb-2">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={handleBack} 
              className="rounded-full hover:bg-secondary"
            >
              <ArrowLeft className="size-5" />
            </Button>
            <h1 className="ml-2 font-display text-lg font-bold leading-tight">Checkout</h1>
          </div>
          <CheckoutStepper currentStep={currentStep} steps={STEPS} />
        </header>
      )}

      <main className={`flex-1 mx-auto w-full max-w-(--container-page) px-4 ${isSuccessScreen ? 'pt-12' : 'pt-6'} pb-32`}>
        <AnimatePresence mode="wait">
          {currentStep === 0 && (
            <Step1Address key="step1" selectedId={selectedAddressId} onSelect={setSelectedAddressId} />
          )}
          {currentStep === 1 && (
            <Step2Preferences 
              key="step2" 
              selectedDeliveryId={selectedDeliveryId} 
              onSelectDelivery={setSelectedDeliveryId}
              instructions={instructions}
              onChangeInstructions={setInstructions}
              isContactless={isContactless}
              onToggleContactless={() => setIsContactless(!isContactless)}
            />
          )}
          {currentStep === 2 && (
            <Step3Payment 
              key="step3"
              selectedPaymentId={selectedPaymentId}
              onSelectPayment={setSelectedPaymentId}
              appliedPromoCode={appliedPromoCode}
              onApplyPromoCode={setAppliedPromoCode}
              onRemovePromoCode={() => setAppliedPromoCode(null)}
            />
          )}
          {currentStep === 3 && (
            <Step4Review 
              key="step4"
              address={address}
              paymentMethod={paymentMethod}
              selectedTip={selectedTip}
              onSelectTip={setSelectedTip}
              subtotal={subtotal}
              discount={discount}
              deliveryFee={deliveryOption.cost}
              taxes={taxes}
              grandTotal={grandTotal}
            />
          )}
          {isSuccessScreen && (
            <Step5Success 
              key="step5"
              paymentMethod={paymentMethod}
              subtotal={subtotal}
              discount={discount}
              deliveryFee={deliveryOption.cost}
              taxes={taxes}
              tip={selectedTip}
              grandTotal={grandTotal}
            />
          )}
        </AnimatePresence>
      </main>

      {!isSuccessScreen && (
        <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pb-safe">
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            className="mb-4 mx-4 w-full max-w-2xl bg-background/80 backdrop-blur-xl border border-border/50 p-2 rounded-[2rem] shadow-2xl"
          >
            {currentStep < STEPS.length - 1 ? (
              <Button 
                onClick={handleNext}
                className="flex h-14 w-full items-center justify-between rounded-full bg-foreground text-background px-6 shadow-lg transition-transform active:scale-[0.98]"
              >
                <span className="font-semibold">Continue to {STEPS[currentStep + 1]}</span>
                <ArrowRight className="size-5" />
              </Button>
            ) : (
              <Button 
                onClick={handlePlaceOrder}
                disabled={isPlacingOrder}
                className="relative flex h-14 w-full items-center justify-between overflow-hidden rounded-full bg-primary px-6 shadow-lg shadow-primary/30 transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-90 disabled:scale-100"
              >
                {/* Shine effect */}
                {!isPlacingOrder && (
                  <div className="absolute inset-0 -translate-x-full animate-[shimmer_3s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                )}
                
                <span className="font-display text-xl font-extrabold text-white relative z-10">
                  ${grandTotal.toFixed(2)}
                </span>

                <div className="flex items-center gap-2 relative z-10">
                  <span className="font-semibold text-white">
                    {isPlacingOrder ? 'Processing...' : 'Place Order'}
                  </span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-md">
                    {isPlacingOrder ? (
                      <Loader2 className="size-4 text-white animate-spin" />
                    ) : (
                      <ArrowRight className="size-4 text-white" />
                    )}
                  </div>
                </div>
              </Button>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
}
