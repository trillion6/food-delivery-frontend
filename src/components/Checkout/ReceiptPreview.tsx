import { motion } from 'framer-motion';
import { MOCK_CART_ITEMS } from '@/data/cartMockData';
import type { PaymentMethodType } from '@/data/checkoutMockData';

interface ReceiptPreviewProps {
  orderId: string;
  date: string;
  paymentMethod: PaymentMethodType;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  taxes: number;
  tip: number;
  grandTotal: number;
}

export function ReceiptPreview({
  orderId,
  date,
  paymentMethod,
  subtotal,
  discount,
  deliveryFee,
  taxes,
  tip,
  grandTotal
}: ReceiptPreviewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: 20 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ type: "spring", damping: 20, delay: 0.5 }}
      style={{ transformStyle: 'preserve-3d' }}
      className="relative w-full max-w-sm mx-auto bg-card rounded-xl shadow-2xl overflow-hidden border border-border/50"
    >
      {/* Receipt Top Zigzag */}
      <div className="absolute top-0 left-0 right-0 h-3 w-full bg-[radial-gradient(circle,hsl(var(--background))_4px,transparent_4px)] bg-[length:12px_12px] -mt-1.5 opacity-50" />
      
      <div className="p-6 pt-8 pb-10 flex flex-col gap-4">
        <div className="flex flex-col items-center border-b border-dashed border-border/60 pb-4">
          <div className="h-12 w-12 rounded-full bg-primary mb-3 flex items-center justify-center">
             <span className="font-display font-bold text-white text-xl">GB</span>
          </div>
          <h3 className="font-display text-lg font-bold">Gourmet Bites</h3>
          <span className="text-xs text-muted-foreground">{date}</span>
          <span className="text-xs text-muted-foreground font-mono mt-1">Order #{orderId}</span>
        </div>

        <div className="flex flex-col gap-2 text-sm border-b border-dashed border-border/60 pb-4">
          {MOCK_CART_ITEMS.map((item) => (
            <div key={item.id} className="flex justify-between">
              <span className="text-muted-foreground">{item.quantity}x {item.name}</span>
              <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2 text-sm border-b border-dashed border-border/60 pb-4">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-green-500">
              <span>Discount</span>
              <span>-${discount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-muted-foreground">Delivery</span>
            <span>${deliveryFee.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Taxes</span>
            <span>${taxes.toFixed(2)}</span>
          </div>
          {tip > 0 && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tip</span>
              <span>${tip.toFixed(2)}</span>
            </div>
          )}
        </div>

        <div className="flex justify-between items-end border-b border-dashed border-border/60 pb-4">
          <span className="font-display font-bold">Total</span>
          <span className="font-display text-2xl font-extrabold">${grandTotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between items-center text-xs">
          <span className="text-muted-foreground">Paid via {paymentMethod.title}</span>
          {paymentMethod.cardDetails && (
            <span className="font-mono">•••• {paymentMethod.cardDetails.last4}</span>
          )}
        </div>
      </div>

      {/* Receipt Bottom Zigzag */}
      <div className="absolute bottom-0 left-0 right-0 h-3 w-full bg-[radial-gradient(circle,hsl(var(--background))_4px,transparent_4px)] bg-[length:12px_12px] -mb-1.5" />
    </motion.div>
  );
}
