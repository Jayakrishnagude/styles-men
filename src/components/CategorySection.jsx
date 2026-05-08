import React from 'react';
import { motion } from 'framer-motion';
import { fallbackImage } from '../data/products';

const CategorySection = ({ categories, onSelectCategory }) => {
  return (
    <section id="categories" className="py-40 bg-surface">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
          <div className="max-w-2xl">
            <span className="text-accent uppercase tracking-[0.5em] text-[10px] font-black mb-8 block">Curation</span>
            <h2 className="text-5xl md:text-7xl font-serif text-primary italic leading-none">SHOP BY STYLE</h2>
          </div>
          <p className="text-secondary text-sm md:text-lg font-light max-w-sm leading-relaxed">
            From sharp tailoring to relaxed weekend essentials, discover our curated styles for every aspect of a modern life.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14">
          {categories.map((cat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: index * 0.1, ease: [0.2, 0, 0, 1] }}
              className="group relative aspect-[3/4] overflow-hidden cursor-pointer shadow-2xl bg-background"
              onClick={() => onSelectCategory(cat.name)}
            >
              <img 
                src={cat.image} 
                alt={cat.name} 
                loading="lazy"
                onError={(e) => { e.target.src = fallbackImage; }}
                className="w-full h-full object-cover transition-all duration-[2s] ease-out group-hover:scale-110 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep/80 via-deep/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-1000" />
              
              <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
                 <h3 className="text-white text-4xl md:text-5xl font-serif mb-8 transform translate-y-6 group-hover:translate-y-0 transition-all duration-1000 italic tracking-tight">
                  {cat.name}
                </h3>
                <div className="w-16 h-[1px] bg-luxury transform scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 delay-100" />
                <span className="mt-8 text-white text-[10px] font-black uppercase tracking-[0.4em] opacity-0 group-hover:opacity-100 transition-all duration-1000 delay-300">
                  Enter Collection
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
