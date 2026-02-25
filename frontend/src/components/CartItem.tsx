import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem as CartItemType, useCart } from '../hooks/useCart';
import { formatPrice } from '../lib/products';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart();

  const customizationText = item.customizations
    ? Object.entries(item.customizations)
        .filter(([, v]) => v)
        .map(([k, v]) => `${k === 'spiceLevel' ? 'Spice' : 'Size'}: ${v}`)
        .join(', ')
    : '';

  return (
    <div className="flex gap-4 py-4 border-b border-border/50 last:border-0">
      <img
        src={item.imageUrl}
        alt={item.name}
        className="w-20 h-20 object-cover rounded-xl shrink-0"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-semibold text-foreground text-sm">{item.name}</h3>
            {customizationText && (
              <p className="text-xs text-muted-foreground mt-0.5">{customizationText}</p>
            )}
          </div>
          <button
            onClick={() => removeItem(item.id, item.customizations)}
            className="text-muted-foreground hover:text-destructive transition-colors p-1 shrink-0"
            aria-label="Remove item"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2 border border-border rounded-full px-1">
            <button
              onClick={() => updateQuantity(item.id, item.customizations, item.quantity - 1)}
              className="w-7 h-7 flex items-center justify-center hover:text-primary transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="text-sm font-semibold w-5 text-center">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.id, item.customizations, item.quantity + 1)}
              className="w-7 h-7 flex items-center justify-center hover:text-primary transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
          <span className="font-bold text-primary">{formatPrice(item.price * item.quantity)}</span>
        </div>
      </div>
    </div>
  );
}
