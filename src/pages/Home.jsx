import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CategoryCard from '../components/CategoryCard';
import ProductGrid from '../components/ProductGrid';
import FeaturedEditorial from '../components/FeaturedEditorial';
import OutfitSection from '../components/OutfitSection';
import TrustSection from '../components/TrustSection';
import Footer from '../components/Footer';
import CartDrawer from '../components/CartDrawer';
import QuickViewModal from '../components/QuickViewModal';
import { products, categories } from '../data/products';

const Home = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans selection:bg-luxury selection:text-surface">
      <Navbar onOpenCart={() => setIsCartOpen(true)} />
      
      <main className="flex-grow">
        <Hero />

        {/* Categories Section */}
        <section id="categories" className="py-24 bg-surface border-t border-border">
          <div className="container mx-auto px-6 md:px-12">
            <div className="text-center mb-16">
              <span className="text-accent uppercase tracking-[0.2em] text-sm font-semibold mb-4 block">
                Collections
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-primary">SHOP BY STYLE</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {categories.map((category, idx) => (
                <CategoryCard key={category.id} category={category} index={idx} />
              ))}
            </div>
          </div>
        </section>

        <FeaturedEditorial />

        <ProductGrid 
          products={products} 
          categories={categories} 
          onQuickView={setQuickViewProduct} 
        />

        <OutfitSection />
        
        <TrustSection />
      </main>

      <Footer />

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
      />
      
      <QuickViewModal 
        product={quickViewProduct} 
        isOpen={!!quickViewProduct} 
        onClose={() => setQuickViewProduct(null)} 
      />
    </div>
  );
};

export default Home;
