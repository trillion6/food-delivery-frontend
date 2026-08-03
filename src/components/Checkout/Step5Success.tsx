import { motion } from 'framer-motion';
import { Confetti } from './Confetti';
import { ReceiptPreview } from './ReceiptPreview';
import { Button } from '@/components/ui/button';
import { ArrowRight, Download, Share2, CheckCircle2 } from 'lucide-react';
import type { PaymentMethodType } from '@/data/checkoutMockData';
import { useNavigate } from 'react-router-dom';
import * as React from 'react';

interface Step5SuccessProps {
  paymentMethod: PaymentMethodType;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  taxes: number;
  tip: number;
  grandTotal: number;
}

export function Step5Success({
  paymentMethod,
  subtotal,
  discount,
  deliveryFee,
  taxes,
  tip,
  grandTotal
}: Step5SuccessProps) {
  const navigate = useNavigate();
  const orderId = React.useMemo(() => Math.random().toString(36).substr(2, 9).toUpperCase(), []);
  const date = React.useMemo(() => new Date().toLocaleString(), []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center text-center gap-6 pb-24"
    >
      <Confetti />
      
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", damping: 15, delay: 0.2 }}
        className="mt-8 flex h-24 w-24 items-center justify-center rounded-full bg-green-500/10"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <CheckCircle2 className="size-14 text-green-500" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex flex-col gap-2"
      >
        <h2 className="font-display text-3xl font-extrabold text-foreground">Order Placed!</h2>
        <p className="text-sm text-muted-foreground max-w-[250px] mx-auto">
          Your food is being prepared and will be with you shortly.
        </p>
      </motion.div>

      <ReceiptPreview 
        orderId={orderId}
        date={date}
        paymentMethod={paymentMethod}
        subtotal={subtotal}
        discount={discount}
        deliveryFee={deliveryFee}
        taxes={taxes}
        tip={tip}
        grandTotal={grandTotal}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="flex gap-4"
      >
        <Button variant="outline" size="icon" className="rounded-full shadow-sm hover:bg-secondary">
          <Download className="size-4 text-foreground" />
        </Button>
        <Button variant="outline" size="icon" className="rounded-full shadow-sm hover:bg-secondary">
          <Share2 className="size-4 text-foreground" />
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, type: "spring" }}
        className="fixed bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur-xl border-t border-border/50 pb-safe z-50 flex flex-col gap-3"
      >
        <Button 
          size="lg" 
          onClick={() => navigate('/order-tracking')}
          className="w-full rounded-full h-14 bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-500/20"
        >
          Track Order
          <ArrowRight className="ml-2 size-5" />
        </Button>
        <Button 
          variant="ghost"
          size="lg" 
          onClick={() => navigate('/home')}
          className="w-full rounded-full h-14"
        >
          Continue Shopping
        </Button>
      </motion.div>
    </motion.div>
  );
}
