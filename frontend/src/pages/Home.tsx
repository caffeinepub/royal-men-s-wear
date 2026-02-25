import { Link } from '@tanstack/react-router';
import { ArrowRight, Clock, Star, Shield, ChevronRight } from 'lucide-react';
import { STATIC_FOOD_ITEMS, CATEGORIES, CATEGORY_IMAGES } from '../lib/products';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';

const FEATURED_IDS = [1, 2, 3, 4];

const HOW_IT_WORKS = [
  {
    step: '01',
    icon: '🍽️',
    title: 'Browse Menu',
    description: 'Explore hundreds of dishes from your favorite local restaurants and cuisines.',
  },
  {
    step: '02',
    icon: '🛒',
    title: 'Place Order',
    description: 'Add items to your cart, customize your order, and checkout in seconds.',
  },
  {
    step: '03',
    icon: '🚀',
    title: 'Fast Delivery',
    description: 'Your food is prepared fresh and delivered hot to your door in 30 minutes.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Sarah Johnson',
    avatar: 'SJ',
    rating: 5,
    text: 'QuickBite is amazing! The food always arrives hot and fresh. The sushi platter is absolutely incredible — restaurant quality at home!',
    location: 'New York, NY',
  },
  {
    name: 'Marcus Chen',
    avatar: 'MC',
    rating: 5,
    text: 'I order from QuickBite at least 3 times a week. The variety is unmatched and delivery is always on time. Highly recommend!',
    location: 'San Francisco, CA',
  },
  {
    name: 'Emily Rodriguez',
    avatar: 'ER',
    rating: 5,
    text: 'The Margherita pizza is the best I\'ve ever had delivered. Crispy crust, fresh ingredients — QuickBite never disappoints!',
    location: 'Austin, TX',
  },
];

const STATS = [
  { value: '10K+', label: 'Happy Customers' },
  { value: '50+', label: 'Partner Restaurants' },
  { value: '30 min', label: 'Avg. Delivery Time' },
  { value: '4.9★', label: 'Average Rating' },
];

export default function Home() {
  const featuredItems = STATIC_FOOD_ITEMS.filter(item => FEATURED_IDS.includes(item.id));
  const categoryItems = CATEGORIES.map(cat => ({
    name: cat,
    imageUrl: CATEGORY_IMAGES[cat],
    itemCount: STATIC_FOOD_ITEMS.filter(i => i.category === cat).length,
  }));

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-food.dim_1600x700.png"
            alt="Delicious food"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 bg-secondary/20 text-secondary border border-secondary/30 text-sm font-semibold px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm">
              🔥 Free delivery on orders over $30
            </span>
            <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Delicious Food,<br />
              <span className="text-secondary">Delivered Fast</span>
            </h1>
            <p className="text-white/80 text-lg mb-8 leading-relaxed">
              Order from the best local restaurants and get your favorite meals delivered to your door in 30 minutes or less.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-primary text-white font-bold px-8 py-4 rounded-full hover:bg-primary/90 transition-all hover:scale-105 shadow-lg shadow-primary/30 text-lg"
              >
                Order Now
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-8 py-4 rounded-full hover:bg-white/20 transition-all border border-white/20 text-lg"
              >
                Learn More
              </Link>
            </div>
            <div className="flex items-center gap-6 mt-10">
              <div className="flex -space-x-2">
                {['A', 'B', 'C', 'D'].map((l, i) => (
                  <div key={i} className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-white text-xs font-bold border-2 border-white">
                    {l}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />)}
                </div>
                <p className="text-white/70 text-sm">10,000+ happy customers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-primary py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {STATS.map(stat => (
              <div key={stat.label}>
                <p className="font-heading text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-white/70 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cuisine Categories */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-heading text-4xl font-bold text-foreground mb-3">Browse by Cuisine</h2>
            <p className="text-muted-foreground text-lg">Find your favorite type of food</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {categoryItems.map(cat => (
              <CategoryCard key={cat.name} name={cat.name} imageUrl={cat.imageUrl} itemCount={cat.itemCount} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="font-heading text-4xl font-bold text-foreground mb-2">Featured Dishes</h2>
              <p className="text-muted-foreground">Our most popular picks, loved by thousands</p>
            </div>
            <Link
              to="/shop"
              className="hidden sm:flex items-center gap-1 text-primary font-semibold hover:gap-2 transition-all"
            >
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredItems.map(item => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
          <div className="text-center mt-8 sm:hidden">
            <Link to="/shop" className="inline-flex items-center gap-1 text-primary font-semibold">
              View All Menu <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl font-bold text-foreground mb-3">How It Works</h2>
            <p className="text-muted-foreground text-lg">Get your food in 3 simple steps</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-primary/30 via-secondary/50 to-primary/30" />
            {HOW_IT_WORKS.map((step, idx) => (
              <div key={idx} className="text-center relative">
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-5 text-4xl relative">
                  {step.icon}
                  <span className="absolute -top-2 -right-2 w-7 h-7 bg-primary text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {idx + 1}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-xl text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl font-bold text-foreground mb-3">What Our Customers Say</h2>
            <p className="text-muted-foreground text-lg">Real reviews from real food lovers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-border/50 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-foreground text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">{t.name}</p>
                    <p className="text-muted-foreground text-xs">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center gap-4 mb-4 text-4xl">
            <Shield className="w-10 h-10 text-white/80" />
            <Clock className="w-10 h-10 text-white/80" />
          </div>
          <h2 className="font-heading text-4xl font-bold text-white mb-4">
            Ready to Order?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Join thousands of happy customers enjoying fast, fresh food delivery every day.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-white text-primary font-bold px-10 py-4 rounded-full hover:bg-white/90 transition-all hover:scale-105 shadow-lg text-lg"
          >
            Explore Menu <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
