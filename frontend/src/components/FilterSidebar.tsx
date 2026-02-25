import { X } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';

export interface FoodFilters {
  categories: string[];
  dietaryTypes: string[];
  priceRange: [number, number];
}

interface FilterSidebarProps {
  filters: FoodFilters;
  onChange: (filters: FoodFilters) => void;
  isOpen: boolean;
  onClose: () => void;
}

const CUISINE_TYPES = ['Pizza', 'Burgers', 'Sushi', 'Pasta', 'Desserts'];
const DIETARY_TYPES = ['Veg', 'NonVeg', 'Vegan'];
const MAX_PRICE = 50;

export default function FilterSidebar({ filters, onChange, isOpen, onClose }: FilterSidebarProps) {
  const toggleCategory = (cat: string) => {
    const updated = filters.categories.includes(cat)
      ? filters.categories.filter(c => c !== cat)
      : [...filters.categories, cat];
    onChange({ ...filters, categories: updated });
  };

  const toggleDietary = (type: string) => {
    const updated = filters.dietaryTypes.includes(type)
      ? filters.dietaryTypes.filter(t => t !== type)
      : [...filters.dietaryTypes, type];
    onChange({ ...filters, dietaryTypes: updated });
  };

  const resetAll = () => {
    onChange({ categories: [], dietaryTypes: [], priceRange: [0, MAX_PRICE] });
  };

  const hasActiveFilters =
    filters.categories.length > 0 ||
    filters.dietaryTypes.length > 0 ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < MAX_PRICE;

  const sidebarContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-heading font-bold text-lg text-foreground">Filters</h2>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button onClick={resetAll} className="text-xs text-primary hover:underline font-medium">
              Reset All
            </button>
          )}
          <button onClick={onClose} className="lg:hidden p-1 hover:text-primary transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Cuisine Type */}
      <div>
        <h3 className="font-semibold text-sm text-foreground mb-3">Cuisine Type</h3>
        <div className="space-y-2">
          {CUISINE_TYPES.map(cat => (
            <div key={cat} className="flex items-center gap-2">
              <Checkbox
                id={`cat-${cat}`}
                checked={filters.categories.includes(cat)}
                onCheckedChange={() => toggleCategory(cat)}
              />
              <Label htmlFor={`cat-${cat}`} className="text-sm cursor-pointer">{cat}</Label>
            </div>
          ))}
        </div>
      </div>

      {/* Dietary Preference */}
      <div>
        <h3 className="font-semibold text-sm text-foreground mb-3">Dietary Preference</h3>
        <div className="space-y-2">
          {DIETARY_TYPES.map(type => (
            <div key={type} className="flex items-center gap-2">
              <Checkbox
                id={`diet-${type}`}
                checked={filters.dietaryTypes.includes(type)}
                onCheckedChange={() => toggleDietary(type)}
              />
              <Label htmlFor={`diet-${type}`} className="text-sm cursor-pointer">
                {type === 'NonVeg' ? 'Non-Veg' : type}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-semibold text-sm text-foreground mb-3">
          Price Range: <span className="text-primary">${filters.priceRange[0]} – ${filters.priceRange[1]}</span>
        </h3>
        <Slider
          min={0}
          max={MAX_PRICE}
          step={1}
          value={filters.priceRange}
          onValueChange={val => onChange({ ...filters, priceRange: val as [number, number] })}
          className="mt-2"
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>$0</span>
          <span>${MAX_PRICE}</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={onClose} />
          <div className="absolute left-0 top-0 bottom-0 w-72 bg-white p-6 overflow-y-auto shadow-xl">
            {sidebarContent}
          </div>
        </div>
      )}
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-border/50 sticky top-24">
          {sidebarContent}
        </div>
      </aside>
    </>
  );
}
