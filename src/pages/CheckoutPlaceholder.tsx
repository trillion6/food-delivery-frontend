import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import * as React from 'react';

/**
 * CheckoutPlaceholder — Temporary route for clicking Proceed to Checkout.
 */
export default function CheckoutPlaceholder() {
  const navigate = useNavigate();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-50 flex h-16 items-center border-b border-border/50 bg-background/80 px-4 backdrop-blur-md">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="mr-4 rounded-full">
          <ArrowLeft className="size-5" />
        </Button>
        <h1 className="font-display text-lg font-bold">Checkout</h1>
      </header>
      
      <main className="flex flex-1 items-center justify-center p-4">
        <EmptyState
          icon={CreditCard}
          title="Checkout Coming Soon"
          description="This page will feature secure payment processing, address confirmation, and final order placement in a future phase."
          actionLabel="Back to Cart"
          onAction={() => navigate(-1)}
        />
      </main>
    </div>
  );
}
