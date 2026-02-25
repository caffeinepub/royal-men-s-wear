import { Link } from '@tanstack/react-router';
import { Clock, Star, Users, Truck, Heart, Leaf, Zap } from 'lucide-react';

const VALUES = [
  {
    icon: Heart,
    title: 'Made with Love',
    description: 'Every dish is prepared with care by our partner restaurants who share our passion for great food.',
  },
  {
    icon: Leaf,
    title: 'Fresh Ingredients',
    description: 'We partner only with restaurants that use fresh, quality ingredients in every meal they prepare.',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Our optimized delivery network ensures your food arrives hot and fresh in 30 minutes or less.',
  },
  {
    icon: Star,
    title: 'Top Rated',
    description: 'With a 4.9-star average rating, we consistently deliver experiences that exceed expectations.',
  },
];

const HIGHLIGHTS = [
  { icon: Users, value: '10,000+', label: 'Happy Customers' },
  { icon: Truck, value: '50+', label: 'Partner Restaurants' },
  { icon: Clock, value: '30 min', label: 'Avg. Delivery Time' },
  { icon: Star, value: '4.9★', label: 'Average Rating' },
];

const TEAM = [
  {
    name: 'Alex Rivera',
    role: 'Founder & CEO',
    avatar: 'AR',
    bio: 'Food enthusiast turned entrepreneur. Alex founded QuickBite with a mission to make great food accessible to everyone.',
  },
  {
    name: 'Jamie Park',
    role: 'Head of Operations',
    avatar: 'JP',
    bio: 'With 10 years in logistics, Jamie ensures every delivery is seamless, on time, and perfectly handled.',
  },
  {
    name: 'Sam Torres',
    role: 'Head of Partnerships',
    avatar: 'ST',
    bio: 'Sam curates our restaurant network, ensuring only the best local eateries join the QuickBite family.',
  },
];

export default function About() {
  return (
    <div className="pt-20 min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-24 bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-white" />
          <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full bg-white" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-5xl sm:text-6xl font-bold text-white mb-6">
            About QuickBite
          </h1>
          <p className="text-white/80 text-xl leading-relaxed">
            We're on a mission to connect food lovers with the best local restaurants, delivering happiness one meal at a time.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-4xl font-bold text-foreground mb-5">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  QuickBite was born in 2020 from a simple frustration: why was it so hard to get great food delivered quickly? Our founder Alex Rivera, a lifelong food lover, set out to solve this problem by building a platform that puts quality and speed first.
                </p>
                <p>
                  Starting with just 5 partner restaurants in one city, we've grown to serve over 10,000 customers across multiple cities, partnering with 50+ of the best local restaurants. Our secret? We only work with restaurants that share our obsession with quality.
                </p>
                <p>
                  Today, QuickBite is more than a delivery service — it's a community of food lovers, chefs, and delivery heroes all working together to bring joy to your table, one delicious meal at a time.
                </p>
              </div>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-primary text-white font-bold px-8 py-3 rounded-full hover:bg-primary/90 transition-colors mt-8"
              >
                Explore Our Menu
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {HIGHLIGHTS.map(h => {
                const Icon = h.icon;
                return (
                  <div key={h.label} className="bg-white rounded-2xl p-6 shadow-sm border border-border/50 text-center hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <p className="font-heading text-3xl font-bold text-primary">{h.value}</p>
                    <p className="text-muted-foreground text-sm mt-1">{h.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-4xl font-bold text-foreground mb-5">Our Mission</h2>
          <p className="text-muted-foreground text-xl leading-relaxed">
            To make delicious, restaurant-quality food accessible to everyone — delivered fast, fresh, and with a smile. We believe great food should never be more than 30 minutes away.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl font-bold text-foreground mb-3">Our Values</h2>
            <p className="text-muted-foreground text-lg">The principles that guide everything we do</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(v => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="bg-white rounded-2xl p-6 shadow-sm border border-border/50 hover:shadow-md transition-shadow text-center">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-foreground mb-2">{v.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{v.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl font-bold text-foreground mb-3">Meet the Team</h2>
            <p className="text-muted-foreground text-lg">The people behind QuickBite</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {TEAM.map(member => (
              <div key={member.name} className="bg-white rounded-2xl p-6 shadow-sm border border-border/50 text-center hover:shadow-md transition-shadow">
                <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
                  {member.avatar}
                </div>
                <h3 className="font-heading font-bold text-lg text-foreground">{member.name}</h3>
                <p className="text-secondary font-medium text-sm mb-3">{member.role}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
