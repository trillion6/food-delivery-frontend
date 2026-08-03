import * as React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Layout, Palette, Zap, Activity, Accessibility } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Transitions, MotionVariants } from '@/animations/motion-system';
import { DesignSystemView } from './DesignSystemView';
import { ThemePlayground } from './ThemePlayground';
import { AnimationShowcase } from './AnimationShowcase';
import { PerformanceMockView } from './PerformanceMockView';
import { A11yCenter } from './A11yCenter';

type Tab = 'design' | 'theme' | 'animation' | 'performance' | 'a11y';

export default function PortfolioDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = React.useState<Tab>('design');

  const tabs = [
    { id: 'design', label: 'Design System', icon: <Layout className="size-4" /> },
    { id: 'theme', label: 'Theme Playground', icon: <Palette className="size-4" /> },
    { id: 'animation', label: 'Animations', icon: <Zap className="size-4" /> },
    { id: 'performance', label: 'Performance', icon: <Activity className="size-4" /> },
    { id: 'a11y', label: 'Accessibility', icon: <Accessibility className="size-4" /> },
  ] as const;

  return (
    <div className="min-h-screen bg-background pb-32 md:pb-0">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-full hover:bg-secondary transition-colors"
            >
              <ChevronLeft className="size-5" />
            </button>
            <h1 className="font-sora font-semibold text-lg">Portfolio Showcase</h1>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex overflow-x-auto scrollbar-hide py-3 gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 whitespace-nowrap transition-colors ${
                  activeTab === tab.id ? 'text-primary-foreground' : 'text-muted-foreground hover:bg-secondary'
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="portfolio-tab"
                    className="absolute inset-0 bg-primary rounded-full -z-10"
                    transition={Transitions.spring}
                  />
                )}
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <motion.div
          key={activeTab}
          variants={MotionVariants.slideUp}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {activeTab === 'design' && <DesignSystemView />}
          {activeTab === 'theme' && <ThemePlayground />}
          {activeTab === 'animation' && <AnimationShowcase />}
          {activeTab === 'performance' && <PerformanceMockView />}
          {activeTab === 'a11y' && <A11yCenter />}
        </motion.div>
      </main>
    </div>
  );
}
