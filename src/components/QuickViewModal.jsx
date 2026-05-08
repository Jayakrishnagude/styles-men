import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Heart, Minus, Plus } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';
import { fallbackImage } from '../data/products';

const QuickViewModal = ({ product, isOpen, onClose, onAddToCart, onToggleWishlist, isWishlisted }) => {
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-deep/90 backdrop-blur-xl"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            className="relative bg-surface w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col lg:flex-row shadow-2xl rounded-sm"
          >
            {/* Close */}
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 z-[60] p-3 bg-surface rounded-full shadow-xl hover:bg-primary hover:text-white transition-all duration-500"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Preview Image */}
            <div className="w-full lg:w-1/2 bg-background relative aspect-[3/4] lg:h-full overflow-hidden">
              <img 
                src={product.image1} 
                alt={product.name} 
                onError={(e) => { e.target.src = fallbackImage; }}
                className="w-full h-full object-cover" 
              />
              {product.tag && (
                <div className="absolute top-8 left-8 bg-primary text-white text-[9px] font-black uppercase tracking-[0.4em] px-5 py-2 shadow-xl">
                  {product.tag}
                </div>
              )}
            </div>

            {/* Brief Control Panel */}
            <div className="w-full lg:w-1/2 p-10 md:p-14 flex flex-col justify-center">
              <div className="mb-10">
                <span className="text-luxury uppercase tracking-[0.4em] text-[10px] font-black mb-4 block">{product.category}</span>
                <h2 className="text-3xl md:text-5xl font-serif text-primary mb-6 italic leading-tight">{product.name}</h2>
                <div className="flex items-center gap-6 mb-8">
                  <span className="text-3xl font-black text-primary tracking-tighter">{formatCurrency(product.price)}</span>
                  {product.oldPrice && (
                    <span className="text-lg text-secondary line-through opacity-30 font-medium tracking-widest">{formatCurrency(product.oldPrice)}</span>
                  )}
                </div>
                <p className="text-secondary text-base font-light leading-relaxed line-clamp-3">
                  {product.description}
                </p>
              </div>

              <div className="space-y-10">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-5 block">Size</span>
                  <div className="flex flex-wrap gap-4">
                    {product.sizes.map(size => (
                      <button 
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-14 h-14 border-2 flex items-center justify-center text-[10px] font-black transition-all duration-500 uppercase tracking-widest ${selectedSize === size ? 'border-primary bg-primary text-white scale-110' : 'border-border text-primary hover:border-primary'}`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-5">
                  <button 
                    onClick={() => { if(selectedSize) onAddToCart(product, selectedSize, quantity); }}
                    disabled={!selectedSize}
                    className={`flex-grow h-16 px-10 font-black uppercase tracking-[0.4em] text-[10px] flex items-center justify-center gap-4 transition-all shadow-xl group ${!selectedSize ? 'bg-secondary/20 cursor-not-allowed' : 'bg-primary text-surface hover:bg-luxury hover:-translate-y-1'}`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    {selectedSize ? 'Procure Now' : 'Select Size'}
                  </button>
                  <button 
                    onClick={() => onToggleWishlist(product)}
                    className={`w-16 h-16 border-2 flex items-center justify-center transition-all duration-500 ${isWishlisted ? 'border-accent bg-accent text-white shadow-xl scale-105' : 'border-border text-primary hover:border-primary'}`}
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : 'stroke-[1.5]'}`} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default QuickViewModal;
