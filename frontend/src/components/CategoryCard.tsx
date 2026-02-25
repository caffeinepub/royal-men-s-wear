import { Link } from '@tanstack/react-router';

interface CategoryCardProps {
  name: string;
  imageUrl: string;
  itemCount?: number;
}

export default function CategoryCard({ name, imageUrl, itemCount }: CategoryCardProps) {
  return (
    <Link to="/shop" className="group block">
      <div className="relative overflow-hidden rounded-2xl aspect-square shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h3 className="font-heading font-bold text-lg">{name}</h3>
          {itemCount !== undefined && (
            <p className="text-white/80 text-xs">{itemCount} items</p>
          )}
        </div>
      </div>
    </Link>
  );
}
