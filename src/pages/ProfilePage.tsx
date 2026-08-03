import { motion, AnimatePresence } from 'framer-motion';
import { ProfileHeader } from '@/components/Profile/ProfileHeader';
import { UserSummary } from '@/components/Profile/UserSummary';
import { LoyaltyCard } from '@/components/Profile/LoyaltyCard';
import { QuickActions } from '@/components/Profile/QuickActions';
import { StatisticsGrid } from '@/components/Profile/StatisticsGrid';
import { RecentOrders } from '@/components/Profile/RecentOrders';
import { FavoriteRestaurants } from '@/components/Profile/FavoriteRestaurants';
import { SavedAddresses } from '@/components/Profile/SavedAddresses';
import { PaymentMethods } from '@/components/Profile/PaymentMethods';
import { Achievements } from '@/components/Profile/Achievements';
import { ReferralCard } from '@/components/Profile/ReferralCard';
import { SupportAccordion } from '@/components/Profile/SupportAccordion';
import { ProfileSkeleton } from '@/components/Profile/ProfileSkeleton';
import * as React from 'react';

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export function ProfilePage() {
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen bg-background pb-24 selection:bg-primary/20">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <ProfileSkeleton key="skeleton" />
        ) : (
          <motion.div 
            key="content"
            initial="hidden"
            animate="show"
            variants={{
              show: {
                transition: { staggerChildren: 0.1 }
              }
            }}
            className="flex flex-col gap-2"
          >
            <ProfileHeader />
            
            <motion.div variants={sectionVariants}>
              <UserSummary />
            </motion.div>

            <motion.div variants={sectionVariants}>
              <LoyaltyCard />
            </motion.div>

            <motion.div variants={sectionVariants}>
              <QuickActions />
            </motion.div>

            <motion.div variants={sectionVariants}>
              <StatisticsGrid />
            </motion.div>

            <motion.div variants={sectionVariants}>
              <RecentOrders />
            </motion.div>

            <motion.div variants={sectionVariants}>
              <FavoriteRestaurants />
            </motion.div>

            <motion.div variants={sectionVariants}>
              <SavedAddresses />
            </motion.div>

            <motion.div variants={sectionVariants}>
              <PaymentMethods />
            </motion.div>

            <motion.div variants={sectionVariants}>
              <Achievements />
            </motion.div>

            <motion.div variants={sectionVariants}>
              <ReferralCard />
            </motion.div>

            <motion.div variants={sectionVariants}>
              <SupportAccordion />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
