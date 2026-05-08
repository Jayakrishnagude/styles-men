import React, { useState, useMemo } from 'react';
import ProductCard from './ProductCard';
import FilterBar from './FilterBar';
import { categories } from '../data/products';
import { motion } from 'framer-motion';

const ProductGrid = ({ products, onOpenDetails, onQuickView, onAddToCart, onToggleWishlist, wishlist, selectedCategory, setSelectedCategory }) => {
  const [selectedSize, setSelectedSize] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSize = selectedSize === 'All' || p.sizes.includes(selectedSize);
      
      return matchesCategory && matchesSize;
    }).sort((a, b) => {
      if (sortBy === 'PriceLow') return a.price - b.price;
      if (sortBy === 'PriceHigh') return b.price - a.price;
      if (sortBy === 'Rating') return b.rating - a.rating;
      return 0; // Newest by default (could add date if available)
    });
  }, [products, selectedCategory, selectedSize, sortBy]);

  const handleReset = () => {
    setSelectedCategory('All');
    setSelectedSize('All');
    setSortBy('Newest');
  };

  return (
    <div id="shop" className="bg-background min-h-screen">
      <FilterBar 
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        sortBy={sortBy}
        setSortBy={setSortBy}
        selectedSize={selectedSize}
        setSelectedSize={setSelectedSize}
        onReset={handleReset}
      />

      <section className="py-40 container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-32 gap-10">
          <div className="max-w-3xl">
            <span className="text-accent uppercase tracking-[0.6em] text-[10px] font-black mb-8 block flex items-center gap-6">
              <span className="w-16 h-[1px] bg-accent"></span>
              Current Intelligence
            </span>
            <h2 className="text-6xl md:text-8xl font-serif text-primary italic leading-none tracking-tighter">LATEST DROPS</h2>
          </div>
          <div className="text-[11px] font-black uppercase tracking-[0.4em] text-secondary/30">
            Cataloging {filteredProducts.length} high-performance pieces
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-12 gap-y-24">
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onOpenDetails={onOpenDetails}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                isWishlisted={wishlist.some(item => item.id === product.id)}
              />
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-56 text-center flex flex-col items-center"
          >
            <div className="w-32 h-[1px] bg-border mb-16" />
            <h3 className="text-4xl font-serif text-primary mb-8 italic tracking-tight">ARCHIVE SEARCH REJECTED</h3>
            <p className="text-secondary text-base font-medium mb-16 max-w-sm leading-relaxed uppercase tracking-widest opacity-60">No garments found matching your tactical parameters.</p>
            <button 
              onClick={handleReset} 
              className="bg-primary text-white px-16 py-7 text-[10px] font-black uppercase tracking-[0.5em] hover:bg-luxury transition-all shadow-2xl"
            >
              Reset Archive Search
            </button>
          </motion.div>
        )}
      </section>
    </div>
  );
};

export default ProductGrid;
