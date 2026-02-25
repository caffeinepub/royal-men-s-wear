import { useCart } from '../hooks/useCart';
import { formatPrice } from '../lib/products';
import { Tag } from 'lucide-react';

export default function OrderSummary() {
  const { items, subtotal, deliveryFee, total } = useCart();
  const itemCount = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-border/50 sticky top-24">
      <h2 className="font-heading font-bold text-xl text-foreground mb-5">Order Summary</h2>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between text-muted-foreground">
          <span>Items ({itemCount})</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Delivery Fee</span>
          <span className={deliveryFee === 0 && subtotal > 0 ? 'text-green-600 font-medium' : ''}>
            {subtotal === 0 ? '—' : deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}
          </span>
        </div>
        {deliveryFee === 0 && subtotal > 0 && (
          <div className="flex items-center gap-1.5 text-green-600 text-xs bg-green-50 rounded-lg px-3 py-2">
            <Tag className="w-3.5 h-3.5" />
            Free delivery applied (order over $30)
          </div>
        )}
        {subtotal > 0 && subtotal < 30 && (
          <p className="text-xs text-muted-foreground bg-muted rounded-lg px-3 py-2">
            Add {formatPrice(30 - subtotal)} more for free delivery!
          </p>
        )}
        <div className="border-t border-border pt-3 flex justify-between font-bold text-base text-foreground">
          <span>Total</span>
          <span className="text-primary">{formatPrice(total)}</span>
        </div>
      </div>

      <button
        className="mt-5 w-full bg-primary text-white font-bold py-3 rounded-full hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={items.length === 0}
      >
        Proceed to Checkout
      </button>

      <p className="text-xs text-muted-foreground text-center mt-3">
        Secure checkout · No hidden fees
      </p>
    </div>
  );
}
