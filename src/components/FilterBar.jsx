import React from 'react';
import { X, SlidersHorizontal } from 'lucide-react';

const FilterBar = ({ 
  categories, 
  selectedCategory, 
  setSelectedCategory, 
  sortBy, 
  setSortBy,
  selectedSize,
  setSelectedSize,
  onReset
}) => {
  const sizes = ["S", "M", "L", "XL", "30", "32", "34", "36", "38", "40", "42", "44", "OS"];

  return (
    <div className="bg-surface/80 backdrop-blur-3xl border-y border-border sticky top-[72px] md:top-[88px] z-[50]">
      <div className="container mx-auto px-6 py-6 flex flex-col xl:flex-row items-center justify-center gap-10">
        
        {/* Precision Controls */}
        <div className="flex flex-wrap items-center justify-center gap-8">
          <div className="flex items-center gap-4">
             <SlidersHorizontal className="w-4 h-4 text-luxury opacity-40" />
             <span className="text-[10px] font-black uppercase tracking-widest text-secondary hidden sm:block">Filter:</span>
          </div>

          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-background border border-border px-6 py-4 text-[10px] font-black uppercase tracking-[0.3em] focus:outline-none cursor-pointer hover:border-primary transition-all shadow-sm"
          >
            <option value="All">All Categories</option>
            {categories.map(cat => <option key={cat.name} value={cat.name}>{cat.name}</option>)}
          </select>

          <select 
            value={selectedSize}
            onChange={(e) => setSelectedSize(e.target.value)}
            className="bg-background border border-border px-6 py-4 text-[10px] font-black uppercase tracking-[0.3em] focus:outline-none cursor-pointer hover:border-primary transition-all shadow-sm"
          >
            <option value="All">All Sizes</option>
            {sizes.map(size => <option key={size} value={size}>{size}</option>)}
          </select>

          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-background border border-border px-6 py-4 text-[10px] font-black uppercase tracking-[0.3em] focus:outline-none cursor-pointer hover:border-primary transition-all shadow-sm"
          >
            <option value="Newest">Sorting: Newest</option>
            <option value="PriceLow">Price: Ascending</option>
            <option value="PriceHigh">Price: Descending</option>
            <option value="Rating">By Performance</option>
          </select>

          <button 
            onClick={onReset}
            className="flex items-center gap-4 px-6 py-4 text-[10px] font-black uppercase tracking-[0.4em] text-secondary hover:text-accent transition-all group"
          >
            <X className="w-4 h-4 group-hover:rotate-90 transition-transform duration-700" />
            Clear
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
