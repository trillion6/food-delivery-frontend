import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Map } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import * as React from 'react';

/**
 * OrderTrackingPlaceholder — Temporary route for clicking Track Order.
 */
export default function OrderTrackingPlaceholder() {
  const navigate = useNavigate();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-50 flex h-16 items-center border-b border-border/50 bg-background/80 px-4 backdrop-blur-md">
        <Button variant="ghost" size="icon" onClick={() => navigate('/home')} className="mr-4 rounded-full">
          <ArrowLeft className="size-5" />
        </Button>
        <h1 className="font-display text-lg font-bold">Live Tracking</h1>
      </header>
      
      <main className="flex flex-1 items-center justify-center p-4">
        <EmptyState
          icon={Map}
          title="Order Tracking Coming Soon"
          description="This page will feature a live map, driver details, and real-time delivery status updates in a future phase."
          actionLabel="Back to Home"
          onAction={() => navigate('/home')}
        />
      </main>
    </div>
  );
}
