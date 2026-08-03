import { motion} from 'framer-motion';
import { TipSelector } from './TipSelector';
import { OrderSummary } from '@/components/Cart/OrderSummary';
import { MapPin, CreditCard } from 'lucide-react';
import type { AddressType, PaymentMethodType } from '@/data/checkoutMockData';
import { MOCK_CART_ITEMS } from '@/data/cartMockData';

interface Step4ReviewProps {
  address: AddressType;
  paymentMethod: PaymentMethodType;
  selectedTip: number;
  onSelectTip: (tip: number) => void;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  taxes: number;
  grandTotal: number;
}

export function Step4Review({
  address,
  paymentMethod,
  selectedTip,
  onSelectTip,
  subtotal,
  discount,
  deliveryFee,
  taxes,
  grandTotal
}: Step4ReviewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col gap-6"
    >
      <div className="flex flex-col gap-1">
        <h2 className="font-display text-2xl font-bold text-foreground">Review Order</h2>
        <p className="text-sm text-muted-foreground">Make sure everything looks good</p>
      </div>

      {/* Mini Summary Cards */}
      <div className="flex gap-3">
        <div className="flex flex-1 flex-col justify-center rounded-2xl border border-border bg-card p-3 shadow-sm">
          <div className="flex items-center gap-2 mb-1 text-muted-foreground">
            <MapPin className="size-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Deliver To</span>
          </div>
          <span className="font-bold text-sm truncate">{address.label}</span>
          <span className="text-xs text-muted-foreground truncate">{address.fullAddress.split('\n')[0]}</span>
        </div>

        <div className="flex flex-1 flex-col justify-center rounded-2xl border border-border bg-card p-3 shadow-sm">
          <div className="flex items-center gap-2 mb-1 text-muted-foreground">
            <CreditCard className="size-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Payment</span>
          </div>
          <span className="font-bold text-sm truncate">{paymentMethod.title}</span>
          {paymentMethod.cardDetails ? (
            <span className="text-xs text-muted-foreground truncate">•••• {paymentMethod.cardDetails.last4}</span>
          ) : (
            <span className="text-xs text-muted-foreground truncate">{paymentMethod.subtitle}</span>
          )}
        </div>
      </div>

      {/* Items Preview */}
      <div className="flex flex-col gap-3">
        <h3 className="font-display text-base font-bold text-foreground">Your Items</h3>
        <div className="rounded-3xl border border-border bg-card p-4 shadow-sm flex flex-col gap-3">
          {MOCK_CART_ITEMS.map((item) => (
            <div key={item.id} className="flex justify-between items-center text-sm">
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded border bg-secondary text-xs font-bold">
                  {item.quantity}x
                </span>
                <span className="font-medium">{item.name}</span>
              </div>
              <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>

      <TipSelector selectedTip={selectedTip} onSelectTip={onSelectTip} />

      {/* Reusing OrderSummary but passing our combined props */}
      <div className="-mx-4 -mb-6">
        <OrderSummary 
          subtotal={subtotal}
          discount={discount}
          deliveryFee={deliveryFee}
          taxes={taxes}
          grandTotal={grandTotal}
        />
      </div>
    </motion.div>
  );
}
