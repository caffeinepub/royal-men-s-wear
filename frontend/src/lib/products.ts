export interface FoodItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  dietaryType: 'Veg' | 'NonVeg' | 'Vegan';
  imageUrl: string;
  isAvailable: boolean;
  rating: number;
}

export const CATEGORIES = ['Pizza', 'Burgers', 'Sushi', 'Pasta', 'Desserts'];

export const STATIC_FOOD_ITEMS: FoodItem[] = [
  {
    id: 1,
    name: 'Margherita Pizza',
    description: 'Classic Italian pizza with fresh tomato sauce, mozzarella cheese, and fragrant basil leaves on a crispy thin crust.',
    price: 14.99,
    category: 'Pizza',
    dietaryType: 'Veg',
    imageUrl: '/assets/generated/food-margherita.dim_600x400.png',
    isAvailable: true,
    rating: 5,
  },
  {
    id: 2,
    name: 'Classic Cheeseburger',
    description: 'Juicy beef patty with melted cheddar cheese, crisp lettuce, tomato, pickles, and our signature sauce in a toasted brioche bun.',
    price: 12.99,
    category: 'Burgers',
    dietaryType: 'NonVeg',
    imageUrl: '/assets/generated/food-cheeseburger.dim_600x400.png',
    isAvailable: true,
    rating: 5,
  },
  {
    id: 3,
    name: 'Sushi Platter',
    description: 'An exquisite selection of fresh nigiri, maki rolls, and sashimi featuring salmon, tuna, and shrimp with wasabi and pickled ginger.',
    price: 24.99,
    category: 'Sushi',
    dietaryType: 'NonVeg',
    imageUrl: '/assets/generated/food-sushi-platter.dim_600x400.png',
    isAvailable: true,
    rating: 5,
  },
  {
    id: 4,
    name: 'Fettuccine Alfredo',
    description: 'Silky fettuccine pasta tossed in a rich, creamy Parmesan Alfredo sauce with a hint of garlic and freshly cracked black pepper.',
    price: 16.99,
    category: 'Pasta',
    dietaryType: 'Veg',
    imageUrl: '/assets/generated/food-alfredo.dim_600x400.png',
    isAvailable: true,
    rating: 4,
  },
  {
    id: 5,
    name: 'Pepperoni Pizza',
    description: 'Loaded with premium pepperoni slices, melted mozzarella, and zesty tomato sauce on a perfectly baked crust.',
    price: 16.99,
    category: 'Pizza',
    dietaryType: 'NonVeg',
    imageUrl: '/assets/generated/food-margherita.dim_600x400.png',
    isAvailable: true,
    rating: 5,
  },
  {
    id: 6,
    name: 'Veggie Burger',
    description: 'A hearty plant-based patty with avocado, roasted peppers, caramelized onions, and chipotle mayo on a whole-grain bun.',
    price: 11.99,
    category: 'Burgers',
    dietaryType: 'Vegan',
    imageUrl: '/assets/generated/food-cheeseburger.dim_600x400.png',
    isAvailable: true,
    rating: 4,
  },
  {
    id: 7,
    name: 'Salmon Roll',
    description: 'Fresh Atlantic salmon with cucumber and avocado wrapped in seasoned sushi rice and nori, served with soy sauce.',
    price: 18.99,
    category: 'Sushi',
    dietaryType: 'NonVeg',
    imageUrl: '/assets/generated/food-sushi-platter.dim_600x400.png',
    isAvailable: true,
    rating: 4,
  },
  {
    id: 8,
    name: 'Penne Arrabbiata',
    description: 'Penne pasta in a fiery tomato sauce with garlic, red chili flakes, and fresh parsley — a bold Italian classic.',
    price: 13.99,
    category: 'Pasta',
    dietaryType: 'Vegan',
    imageUrl: '/assets/generated/food-alfredo.dim_600x400.png',
    isAvailable: true,
    rating: 4,
  },
  {
    id: 9,
    name: 'Chocolate Lava Cake',
    description: 'Warm, decadent chocolate cake with a gooey molten center, served with a scoop of vanilla bean ice cream.',
    price: 8.99,
    category: 'Desserts',
    dietaryType: 'Veg',
    imageUrl: '/assets/generated/category-desserts.dim_400x400.png',
    isAvailable: true,
    rating: 5,
  },
  {
    id: 10,
    name: 'Mango Sorbet',
    description: 'Refreshing, dairy-free mango sorbet made with real Alphonso mangoes — light, tropical, and utterly delicious.',
    price: 6.99,
    category: 'Desserts',
    dietaryType: 'Vegan',
    imageUrl: '/assets/generated/category-desserts.dim_400x400.png',
    isAvailable: true,
    rating: 4,
  },
];

export const CATEGORY_IMAGES: Record<string, string> = {
  Pizza: '/assets/generated/category-pizza.dim_400x400.png',
  Burgers: '/assets/generated/category-burger.dim_400x400.png',
  Sushi: '/assets/generated/category-sushi.dim_400x400.png',
  Pasta: '/assets/generated/category-pasta.dim_400x400.png',
  Desserts: '/assets/generated/category-desserts.dim_400x400.png',
};

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}
