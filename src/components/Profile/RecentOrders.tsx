import { motion } from 'framer-motion';
import { RefreshCcw } from 'lucide-react';
import { MOCK_RECENT_ORDERS } from '@/data/profileMockData';
import { Button } from '@/components/ui/button';

export function RecentOrders() {
  return (
    <div className="px-4 py-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-bold text-xl">Recent Orders</h3>
        <Button variant="link" className="text-primary p-0 h-auto font-bold">See All</Button>
      </div>
      
      <div className="flex flex-col gap-4">
        {MOCK_RECENT_ORDERS.map((order, i) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group flex flex-col gap-3 rounded-2xl bg-card border border-border/50 p-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between border-b border-border/50 pb-3">
              <span className="text-xs font-medium text-muted-foreground">{order.date}</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${order.status === 'Delivered' ? 'bg-green-500/10 text-green-600' : 'bg-red-500/10 text-red-600'}`}>
                {order.status}
              </span>
            </div>
            
            <div className="flex gap-4">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-secondary">
                <img src={order.image} alt={order.restaurant} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="flex flex-1 flex-col justify-center">
                <h4 className="font-bold">{order.restaurant}</h4>
                <p className="text-xs text-muted-foreground line-clamp-1">{order.items}</p>
                <span className="text-sm font-bold mt-1">${order.amount.toFixed(2)}</span>
              </div>
            </div>

            <Button className="w-full rounded-xl bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary">
              <RefreshCcw className="size-4 mr-2" />
              Order Again
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
