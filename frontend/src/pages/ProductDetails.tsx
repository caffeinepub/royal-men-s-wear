import { useState } from 'react';
import { useParams, Link } from '@tanstack/react-router';
import { ArrowLeft, Star, ShoppingCart, Leaf, Beef, Sprout, Plus, Minus, CheckCircle } from 'lucide-react';
import { STATIC_FOOD_ITEMS, formatPrice } from '../lib/products';
import { useCart } from '../hooks/useCart';
import ProductCard from '../components/ProductCard';

const dietaryConfig = {
  Veg: { label: 'Vegetarian', icon: Leaf, color: 'text-green-600 bg-green-50 border-green-200' },
  NonVeg: { label: 'Non-Vegetarian', icon: Beef, color: 'text-red-600 bg-red-50 border-red-200' },
  Vegan: { label: 'Vegan', icon: Sprout, color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
};

const SPICE_LEVELS = ['Mild', 'Medium', 'Hot', 'Extra Hot'];
const PORTION_SIZES = ['Small', 'Regular', 'Large'];

export default function ProductDetails() {
  const { id } = useParams({ from: '/product/$id' });
  const item = STATIC_FOOD_ITEMS.find(p => String(p.id) === id);
  const { addItem } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [spiceLevel, setSpiceLevel] = useState('Medium');
  const [portionSize, setPortionSize] = useState('Regular');
  const [added, setAdded] = useState(false);

  if (!item) {
    return (
      <div className="pt-24 min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-5xl">🍽️</p>
        <h2 className="font-heading text-2xl font-bold text-foreground">Item not found</h2>
        <Link to="/shop" className="text-primary hover:underline font-medium">Back to Menu</Link>
      </div>
    );
  }

  const dietary = dietaryConfig[item.dietaryType];
  const DietaryIcon = dietary.icon;

  const handleAddToCart = () => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      imageUrl: item.imageUrl,
      quantity,
      customizations: { spiceLevel, portionSize },
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const related = STATIC_FOOD_ITEMS.filter(p => p.category === item.category && p.id !== item.id).slice(0, 4);

  return (
    <div className="pt-20 min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <Link to="/shop" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Menu
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image */}
          <div className="rounded-3xl overflow-hidden aspect-[4/3] shadow-lg">
            <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <span className={`inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-full border ${dietary.color}`}>
                <DietaryIcon className="w-4 h-4" />
                {dietary.label}
              </span>
              <span className="text-sm text-muted-foreground bg-muted px-3 py-1.5 rounded-full">{item.category}</span>
            </div>

            <h1 className="font-heading text-4xl font-bold text-foreground mb-3">{item.name}</h1>

            <div className="flex items-center gap-2 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`w-5 h-5 ${i < item.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}`} />
              ))}
              <span className="text-sm text-muted-foreground">({item.rating}.0 rating)</span>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-6">{item.description}</p>

            <p className="font-heading text-4xl font-bold text-primary mb-8">{formatPrice(item.price)}</p>

            {/* Customizations */}
            <div className="space-y-5 mb-8">
              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">Spice Level</label>
                <div className="flex flex-wrap gap-2">
                  {SPICE_LEVELS.map(level => (
                    <button
                      key={level}
                      onClick={() => setSpiceLevel(level)}
                      className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                        spiceLevel === level
                          ? 'bg-primary text-white border-primary'
                          : 'border-border text-foreground hover:border-primary hover:text-primary'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">Portion Size</label>
                <div className="flex flex-wrap gap-2">
                  {PORTION_SIZES.map(size => (
                    <button
                      key={size}
                      onClick={() => setPortionSize(size)}
                      className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                        portionSize === size
                          ? 'bg-primary text-white border-primary'
                          : 'border-border text-foreground hover:border-primary hover:text-primary'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 border border-border rounded-full px-2">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-9 h-9 flex items-center justify-center hover:text-primary transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-bold text-lg w-6 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="w-9 h-9 flex items-center justify-center hover:text-primary transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-2 font-bold py-3 rounded-full transition-all ${
                  added
                    ? 'bg-green-500 text-white'
                    : 'bg-primary text-white hover:bg-primary/90 hover:scale-[1.02]'
                }`}
              >
                {added ? (
                  <><CheckCircle className="w-5 h-5" /> Added to Cart!</>
                ) : (
                  <><ShoppingCart className="w-5 h-5" /> Add to Cart — {formatPrice(item.price * quantity)}</>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Related Items */}
        {related.length > 0 && (
          <section>
            <h2 className="font-heading text-2xl font-bold text-foreground mb-6">More from {item.category}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map(r => (
                <ProductCard key={r.id} item={r} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
