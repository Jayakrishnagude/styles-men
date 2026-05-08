import React, { useState, useEffect } from 'react';
import { Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ onOpenCart, onOpenWishlist, cartCount, wishlistCount, onSelectCategory }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Home', href: '#' },
    { name: 'New Arrivals', href: '#shop', category: 'All' },
    { name: 'Shirts', href: '#shop', category: 'Shirts' },
    { name: 'T-Shirts', href: '#shop', category: 'T-Shirts' },
    { name: 'Pants', href: '#shop', category: 'Pants' },
    { name: 'Caps', href: '#shop', category: 'Caps' },
    { name: 'Track Pants', href: '#shop', category: 'Track Pants' },
    { name: 'Jackets', href: '#shop', category: 'Jackets' }
  ];

  const handleSmoothScroll = (e, href, category) => {
    e.preventDefault();
    if (category) {
      onSelectCategory(category);
    }
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.querySelector(href);
      if (element) {
        const offset = 100;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ${
          isScrolled ? 'bg-surface/90 backdrop-blur-3xl py-4 shadow-sm' : 'bg-transparent py-10'
        }`}
      >
        <div className="container mx-auto px-6 grid grid-cols-3 items-center">
          {/* Left: Branding */}
          <div className="flex items-center gap-8">
            <button 
              className="lg:hidden text-primary p-2 -ml-2" 
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Toggle Menu"
            >
              <Menu className="w-6 h-6 stroke-[1.5]" />
            </button>
            <a 
              href="#" 
              onClick={(e) => handleSmoothScroll(e, '#')}
              className="text-2xl md:text-3xl font-black tracking-[-0.05em] text-primary uppercase whitespace-nowrap"
            >
              STYLE MENS
            </a>
          </div>

          {/* Center: Desktop Links */}
          <div className="hidden lg:flex justify-center gap-10 xl:gap-14">
            {menuItems.slice(1, 6).map((item) => (
              <a 
                key={item.name} 
                href={item.href}
                onClick={(e) => handleSmoothScroll(e, item.href, item.category)}
                className="text-[10px] font-black uppercase tracking-[0.3em] text-primary hover:text-luxury transition-all relative group whitespace-nowrap"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-luxury transition-all duration-700 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Right: Actions */}
          <div className="flex items-center justify-end gap-6 md:gap-10">
            <button 
              onClick={onOpenWishlist}
              className="text-primary hover:text-luxury transition-all relative group"
              aria-label="Wishlist"
            >
              <Heart className={`w-5 h-5 stroke-[1.5] ${wishlistCount > 0 ? 'fill-accent text-accent' : ''}`} />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-xl">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button 
              onClick={onOpenCart}
              className="text-primary hover:text-luxury transition-all relative group"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
              <span className="absolute -top-2 -right-2 bg-primary text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center group-hover:bg-luxury transition-all shadow-xl">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Fullscreen Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            transition={{ type: 'spring', damping: 40, stiffness: 400 }}
            className="fixed inset-0 bg-surface z-[1000] flex flex-col p-12 overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-24">
              <span className="text-3xl font-black tracking-tighter text-primary">STYLE MENS</span>
              <button onClick={() => setMobileMenuOpen(false)} aria-label="Close Menu">
                <X className="w-8 h-8 text-primary" />
              </button>
            </div>
            <div className="flex flex-col gap-12">
              {menuItems.map((item, idx) => (
                <motion.a
                  key={item.name}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  href={item.href}
                  onClick={(e) => handleSmoothScroll(e, item.href, item.category)}
                  className="text-5xl font-serif text-primary hover:text-luxury transition-colors italic tracking-tight"
                >
                  {item.name}
                </motion.a>
              ))}
            </div>
            <div className="mt-auto pt-16 border-t border-border flex flex-col gap-8">
               <div className="flex gap-10">
                  <a href="#" className="text-xs font-black uppercase tracking-widest text-secondary hover:text-primary transition-colors">Instagram</a>
                  <a href="#" className="text-xs font-black uppercase tracking-widest text-secondary hover:text-primary transition-colors">Facebook</a>
               </div>
               <p className="text-[10px] text-secondary/50 font-bold uppercase tracking-widest leading-loose">
                  Premium Men's Fashion curated for the modern world.<br/>EST. 1992
               </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
