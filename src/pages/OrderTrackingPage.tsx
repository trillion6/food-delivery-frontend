import * as React from 'react';
import { AnimatePresence } from 'framer-motion';
import { TrackingHeader } from '@/components/Tracking/TrackingHeader';
import { MockMap } from '@/components/Tracking/MockMap';
import { RouteLayer } from '@/components/Tracking/RouteLayer';
import { MapMarkers } from '@/components/Tracking/MapMarkers';
import { DeliveryRider } from '@/components/Tracking/DeliveryRider';
import { EtaCard } from '@/components/Tracking/EtaCard';
import { BottomSheet } from '@/components/Tracking/BottomSheet';
import { OrderDeliveredState } from '@/components/Tracking/OrderDeliveredState';
import { TrackingSkeleton } from '@/components/Tracking/TrackingSkeleton';
import { MOCK_TIMELINE } from '@/data/trackingMockData';

export function OrderTrackingPage() {
  const [isLoading, setIsLoading] = React.useState(true);
  const [currentStepIndex, setCurrentStepIndex] = React.useState(0);
  const [progress, setProgress] = React.useState(0);
  
  React.useEffect(() => {
    // Initial loading simulation
    const loadTimer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(loadTimer);
  }, []);

  React.useEffect(() => {
    if (isLoading) return;

    // Fast-forward delivery simulation for demo purposes
    // We update progress from 0 to 1 over ~20 seconds
    const DURATION = 20000; 
    const intervalTime = 50;
    const increment = intervalTime / DURATION;
    
    const timer = setInterval(() => {
      setProgress(prev => {
        const next = Math.min(prev + increment, 1);
        
        // Sync timeline step index with progress percentage roughly
        if (next < 0.1) setCurrentStepIndex(0);      // Confirmed
        else if (next < 0.2) setCurrentStepIndex(1); // Preparing
        else if (next < 0.4) setCurrentStepIndex(2); // Picked Up
        else if (next < 0.7) setCurrentStepIndex(3); // On The Way
        else if (next < 0.95) setCurrentStepIndex(4); // Nearby
        else setCurrentStepIndex(5);                  // Delivered

        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isLoading]);

  const currentStep = MOCK_TIMELINE[currentStepIndex];
  
  // Calculate a fake remaining time string
  const totalMinutes = 12;
  const remainingMinutes = Math.max(1, Math.round(totalMinutes * (1 - progress)));
  const etaTime = `${remainingMinutes} min`;

  return (
    <div className="relative min-h-screen bg-background overflow-hidden selection:bg-primary/20">
      <AnimatePresence>
        {isLoading && <TrackingSkeleton key="skeleton" />}
      </AnimatePresence>

      <TrackingHeader orderId="ORD-78291" />
      
      <main className="absolute inset-0">
        <MockMap>
          <RouteLayer progress={progress} />
          <MapMarkers />
          {progress < 1 && (
            <DeliveryRider progress={progress} />
          )}
        </MockMap>

        {progress < 1 && (
          <EtaCard 
            eta={etaTime} 
            status={currentStep.label} 
            progress={progress} 
          />
        )}
      </main>

      <BottomSheet currentStepIndex={currentStepIndex} />

      <AnimatePresence>
        {currentStepIndex === MOCK_TIMELINE.length - 1 && (
          <OrderDeliveredState key="delivered" />
        )}
      </AnimatePresence>
    </div>
  );
}
