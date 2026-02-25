import { Link } from '@tanstack/react-router';
import { Star, ShoppingCart, Leaf, Beef, Sprout } from 'lucide-react';
import { FoodItem, formatPrice } from '../lib/products';
import { useCart } from '../hooks/useCart';

interface ProductCardProps {
  item: FoodItem;
}

const dietaryConfig = {
  Veg: { label: 'Veg', icon: Leaf, color: 'text-green-600 bg-green-50 border-green-200' },
  NonVeg: { label: 'Non-Veg', icon: Beef, color: 'text-red-600 bg-red-50 border-red-200' },
  Vegan: { label: 'Vegan', icon: Sprout, color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
};

export default function ProductCard({ item }: ProductCardProps) {
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      imageUrl: item.imageUrl,
    });
  };

  const dietary = dietaryConfig[item.dietaryType];
  const DietaryIcon = dietary.icon;

  return (
    <Link to="/product/$id" params={{ id: String(item.id) }} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-border/50 hover:-translate-y-1">
        {/* Image */}
        <div className="relative overflow-hidden aspect-[3/2]">
          <img
            src={item.imageUrl}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Dietary badge */}
          <span className={`absolute top-3 left-3 flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full border ${dietary.color}`}>
            <DietaryIcon className="w-3 h-3" />
            {dietary.label}
          </span>
          {/* Quick add overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <button
              onClick={handleAddToCart}
              className="bg-white text-primary font-semibold text-sm px-5 py-2 rounded-full hover:bg-primary hover:text-white transition-colors flex items-center gap-2 shadow-lg"
            >
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-heading font-semibold text-foreground text-base leading-tight group-hover:text-primary transition-colors">
              {item.name}
            </h3>
            <span className="text-primary font-bold text-base shrink-0">{formatPrice(item.price)}</span>
          </div>
          <p className="text-muted-foreground text-xs line-clamp-2 mb-3">{item.description}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${i < item.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}`}
                />
              ))}
              <span className="text-xs text-muted-foreground ml-1">({item.rating}.0)</span>
            </div>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{item.category}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
