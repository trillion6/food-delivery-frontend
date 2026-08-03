import { motion, animate } from 'framer-motion';
import { MOCK_STATS } from '@/data/profileMockData';
import * as React from 'react';

function Counter({ from, to, prefix = '', suffix = '' }: { from: number, to: number, prefix?: string, suffix?: string }) {
  const nodeRef = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    const node = nodeRef.current;
    if (!node) return;

    const controls = animate(from, to, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate(value) {
        node.textContent = `${prefix}${Math.round(value).toLocaleString()}${suffix}`;
      },
    });

    return () => controls.stop();
  }, [from, to, prefix, suffix]);

  return <span ref={nodeRef} className="font-display text-2xl font-bold" />;
}

export function StatisticsGrid() {
  return (
    <div className="px-4 py-2">
      <h3 className="font-display font-bold text-xl mb-4">Your Journey</h3>
      <div className="grid grid-cols-2 gap-3">
        {MOCK_STATS.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, type: 'spring' }}
            className="flex flex-col gap-1 rounded-2xl bg-card border border-border/50 p-4 shadow-sm"
          >
            <span className="text-xs font-medium text-muted-foreground">{stat.label}</span>
            <Counter from={0} to={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
