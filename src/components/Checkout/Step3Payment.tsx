import { motion } from 'framer-motion';
import { PaymentCard } from './PaymentCard';
import { PromoCode } from './PromoCode';
import { MOCK_PAYMENT_METHODS } from '@/data/checkoutMockData';

interface Step3PaymentProps {
  selectedPaymentId: string;
  onSelectPayment: (id: string) => void;
  appliedPromoCode: string | null;
  onApplyPromoCode: (code: string) => void;
  onRemovePromoCode: () => void;
}

export function Step3Payment({
  selectedPaymentId,
  onSelectPayment,
  appliedPromoCode,
  onApplyPromoCode,
  onRemovePromoCode
}: Step3PaymentProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col gap-6"
    >
      <div className="flex flex-col gap-1">
        <h2 className="font-display text-2xl font-bold text-foreground">Payment Method</h2>
        <p className="text-sm text-muted-foreground">Choose how you want to pay</p>
      </div>

      <div className="flex flex-col gap-4">
        {MOCK_PAYMENT_METHODS.map((method, idx) => (
          <motion.div
            key={method.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <PaymentCard 
              method={method}
              isSelected={selectedPaymentId === method.id}
              onSelect={() => onSelectPayment(method.id)}
            />
          </motion.div>
        ))}
      </div>

      <PromoCode 
        appliedCode={appliedPromoCode}
        onApply={onApplyPromoCode}
        onRemove={onRemovePromoCode}
      />
    </motion.div>
  );
}
