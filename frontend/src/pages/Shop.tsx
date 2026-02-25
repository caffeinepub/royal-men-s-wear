import { useState, useMemo } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { STATIC_FOOD_ITEMS } from '../lib/products';
import ProductCard from '../components/ProductCard';
import FilterSidebar, { FoodFilters } from '../components/FilterSidebar';

const SORT_OPTIONS = [
  { value: 'popularity', label: 'Most Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name', label: 'Name A–Z' },
];

export default function Shop() {
  const [filters, setFilters] = useState<FoodFilters>({
    categories: [],
    dietaryTypes: [],
    priceRange: [0, 50],
  });
  const [sort, setSort] = useState('popularity');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filtered = useMemo(() => {
    let items = [...STATIC_FOOD_ITEMS];

    if (filters.categories.length > 0) {
      items = items.filter(i => filters.categories.includes(i.category));
    }
    if (filters.dietaryTypes.length > 0) {
      items = items.filter(i => filters.dietaryTypes.includes(i.dietaryType));
    }
    items = items.filter(i => i.price >= filters.priceRange[0] && i.price <= filters.priceRange[1]);

    switch (sort) {
      case 'price-asc': items.sort((a, b) => a.price - b.price); break;
      case 'price-desc': items.sort((a, b) => b.price - a.price); break;
      case 'name': items.sort((a, b) => a.name.localeCompare(b.name)); break;
      case 'popularity': default: items.sort((a, b) => b.rating - a.rating); break;
    }

    return items;
  }, [filters, sort]);

  const activeFilterCount =
    filters.categories.length +
    filters.dietaryTypes.length +
    (filters.priceRange[0] > 0 || filters.priceRange[1] < 50 ? 1 : 0);

  const removeCategory = (cat: string) =>
    setFilters(f => ({ ...f, categories: f.categories.filter(c => c !== cat) }));
  const removeDietary = (type: string) =>
    setFilters(f => ({ ...f, dietaryTypes: f.dietaryTypes.filter(t => t !== type) }));

  return (
    <div className="pt-20 min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-heading text-4xl font-bold text-foreground mb-2">Our Menu</h1>
          <p className="text-muted-foreground">Explore our full selection of delicious dishes</p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden flex items-center gap-2 border border-border rounded-full px-4 py-2 text-sm font-medium hover:border-primary hover:text-primary transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {activeFilterCount > 0 && (
                <span className="bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{filtered.length}</span> items found
            </p>
          </div>
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="border border-border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 bg-white"
          >
            {SORT_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        {/* Active filter chips */}
        {(filters.categories.length > 0 || filters.dietaryTypes.length > 0) && (
          <div className="flex flex-wrap gap-2 mb-5">
            {filters.categories.map(cat => (
              <span key={cat} className="flex items-center gap-1 bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full">
                {cat}
                <button onClick={() => removeCategory(cat)} className="hover:text-primary/70">
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            {filters.dietaryTypes.map(type => (
              <span key={type} className="flex items-center gap-1 bg-secondary/10 text-secondary text-xs font-medium px-3 py-1 rounded-full">
                {type === 'NonVeg' ? 'Non-Veg' : type}
                <button onClick={() => removeDietary(type)} className="hover:text-secondary/70">
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        <div className="flex gap-8">
          <FilterSidebar
            filters={filters}
            onChange={setFilters}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />

          <div className="flex-1 min-w-0">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-5xl mb-4">🍽️</p>
                <h3 className="font-heading font-bold text-xl text-foreground mb-2">No items found</h3>
                <p className="text-muted-foreground mb-5">Try adjusting your filters</p>
                <button
                  onClick={() => setFilters({ categories: [], dietaryTypes: [], priceRange: [0, 50] })}
                  className="bg-primary text-white font-semibold px-6 py-2.5 rounded-full hover:bg-primary/90 transition"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map(item => (
                  <ProductCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
