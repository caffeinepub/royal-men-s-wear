import { useState, useEffect } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { ShoppingCart, Search, Menu, X, UtensilsCrossed } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import LoginModal from './LoginModal';
import SignupModal from './SignupModal';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const { totalItems } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate({ to: '/shop', search: { q: searchQuery.trim() } as never });
      setSearchQuery('');
      setMobileOpen(false);
    }
  };

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Menu', to: '/shop' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-md py-2' : 'bg-white/95 backdrop-blur-sm py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <img
                src="/assets/generated/logo-quickbite.dim_300x100.png"
                alt="QuickBite"
                className="h-10 w-auto object-contain"
                onError={e => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
              <span className="font-heading text-2xl font-bold text-primary flex items-center gap-1">
                <UtensilsCrossed className="w-6 h-6 text-secondary" />
                QuickBite
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                  activeProps={{ className: 'text-primary font-semibold' }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Search */}
            <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 max-w-xs">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search food items..."
                  className="w-full pl-9 pr-4 py-2 text-sm rounded-full border border-border bg-muted/40 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                />
              </div>
            </form>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowLogin(true)}
                className="hidden md:inline-flex text-sm font-medium text-foreground hover:text-primary transition-colors px-3 py-1.5"
              >
                Login
              </button>
              <button
                onClick={() => setShowSignup(true)}
                className="hidden md:inline-flex text-sm font-semibold bg-primary text-white px-4 py-1.5 rounded-full hover:bg-primary/90 transition-colors"
              >
                Sign Up
              </button>

              <Link to="/cart" className="relative p-2 hover:text-primary transition-colors">
                <ShoppingCart className="w-6 h-6" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-secondary text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {totalItems > 99 ? '99+' : totalItems}
                  </span>
                )}
              </Link>

              <button
                className="md:hidden p-2"
                onClick={() => setMobileOpen(v => !v)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileOpen && (
            <div className="md:hidden mt-3 pb-4 border-t border-border pt-4 space-y-3">
              <form onSubmit={handleSearch} className="flex items-center">
                <div className="relative w-full">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search food items..."
                    className="w-full pl-9 pr-4 py-2 text-sm rounded-full border border-border bg-muted/40 focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
              </form>
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block text-sm font-medium text-foreground hover:text-primary transition-colors py-1"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => { setShowLogin(true); setMobileOpen(false); }}
                  className="flex-1 text-sm font-medium border border-primary text-primary py-2 rounded-full hover:bg-primary/5 transition"
                >
                  Login
                </button>
                <button
                  onClick={() => { setShowSignup(true); setMobileOpen(false); }}
                  className="flex-1 text-sm font-semibold bg-primary text-white py-2 rounded-full hover:bg-primary/90 transition"
                >
                  Sign Up
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      <LoginModal
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
        onSwitchToSignup={() => { setShowLogin(false); setShowSignup(true); }}
      />
      <SignupModal
        isOpen={showSignup}
        onClose={() => setShowSignup(false)}
        onSwitchToLogin={() => { setShowSignup(false); setShowLogin(true); }}
      />
    </>
  );
}
