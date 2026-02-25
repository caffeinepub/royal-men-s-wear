import { Link } from '@tanstack/react-router';
import { ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import CartItem from '../components/CartItem';
import OrderSummary from '../components/OrderSummary';

export default function Cart() {
  const { items, clearCart } = useCart();

  return (
    <div className="pt-20 min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-heading text-4xl font-bold text-foreground">Your Cart</h1>
            <p className="text-muted-foreground mt-1">
              {items.length === 0 ? 'Your cart is empty' : `${items.reduce((s, i) => s + i.quantity, 0)} item(s) in your cart`}
            </p>
          </div>
          {items.length > 0 && (
            <button
              onClick={clearCart}
              className="text-sm text-muted-foreground hover:text-destructive transition-colors"
            >
              Clear Cart
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="text-center py-24">
            <ShoppingBag className="w-20 h-20 text-muted-foreground/30 mx-auto mb-6" />
            <h2 className="font-heading text-2xl font-bold text-foreground mb-3">Nothing here yet!</h2>
            <p className="text-muted-foreground mb-8">Add some delicious food to your cart and come back.</p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-primary text-white font-bold px-8 py-3 rounded-full hover:bg-primary/90 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Browse Menu
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-border/50">
                {items.map(item => (
                  <CartItem key={`${item.id}-${JSON.stringify(item.customizations)}`} item={item} />
                ))}
              </div>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-primary font-medium hover:underline mt-4 text-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                Continue Shopping
              </Link>
            </div>
            <div>
              <OrderSummary />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
