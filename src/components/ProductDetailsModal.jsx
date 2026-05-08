import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Heart, Minus, Plus, Shield, Info, Wind } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';
import { fallbackImage } from '../data/products';

const ProductDetailsModal = ({ product, isOpen, onClose, onAddToCart, onToggleWishlist, isWishlisted }) => {
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  if (!product) return null;

  const tabs = [
    { id: 'description', label: 'Overview', icon: <Info className="w-4 h-4" /> },
    { id: 'specs', label: 'Material & Fit', icon: <Shield className="w-4 h-4" /> },
    { id: 'care', label: 'Maintenance', icon: <Wind className="w-4 h-4" /> }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-0 md:p-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-deep/95 backdrop-blur-2xl"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ type: "spring", damping: 35, stiffness: 300 }}
            className="relative bg-surface w-full max-w-7xl h-full md:h-auto md:max-h-[90vh] overflow-hidden flex flex-col lg:flex-row shadow-[0_120px_240px_-60px_rgba(0,0,0,0.6)] rounded-sm"
          >
            {/* Close Trigger */}
            <button 
              onClick={onClose}
              className="absolute top-10 right-10 z-[70] p-4 bg-surface rounded-full shadow-2xl hover:bg-primary hover:text-white transition-all duration-700 active:scale-90"
            >
              <X className="w-7 h-7 stroke-[1.5]" />
            </button>

            {/* Media Gallery Canvas */}
            <div className="w-full lg:w-[55%] bg-background relative overflow-y-auto scrollbar-hide grid grid-cols-1 md:grid-cols-2 gap-1 p-1">
              <div className="aspect-[3/4] overflow-hidden">
                <img 
                  src={product.image1} 
                  alt={product.name} 
                  onError={(e) => { e.target.src = fallbackImage; }}
                  className="w-full h-full object-cover transition-transform duration-[2s] hover:scale-105" 
                />
              </div>
              <div className="aspect-[3/4] overflow-hidden">
                <img 
                  src={product.image2} 
                  alt={product.name + " alternate view"} 
                  onError={(e) => { e.target.src = fallbackImage; }}
                  className="w-full h-full object-cover transition-transform duration-[2s] hover:scale-105" 
                />
              </div>
              {product.tag && (
                <div className="absolute top-12 left-12 z-20 bg-primary text-white text-[11px] font-black uppercase tracking-[0.5em] px-8 py-3 shadow-2xl">
                  {product.tag}
                </div>
              )}
            </div>

            {/* Procurement Board */}
            <div className="w-full lg:w-[45%] p-12 md:p-20 flex flex-col overflow-y-auto scrollbar-hide bg-surface">
              <div className="mb-16">
                <div className="flex items-center gap-6 mb-10">
                   <span className="text-luxury uppercase tracking-[0.5em] text-[10px] font-black">{product.category}</span>
                   <div className="w-12 h-[1px] bg-border"></div>
                   <div className="flex items-center gap-2">
                      <span className="text-xs font-black">{product.rating}</span>
                      <svg className="w-4 h-4 text-luxury fill-current" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                   </div>
                </div>
                <h2 className="text-5xl md:text-7xl font-serif text-primary mb-12 italic leading-[1.1] tracking-tight">{product.name}</h2>
                
                <div className="flex items-baseline gap-10 mb-16">
                  <span className="text-5xl font-black text-primary tracking-tighter">{formatCurrency(product.price)}</span>
                  {product.oldPrice && (
                    <span className="text-2xl text-secondary line-through opacity-30 font-medium tracking-widest">{formatCurrency(product.oldPrice)}</span>
                  )}
                </div>

                {/* Tabbed Intelligence */}
                <div className="mb-16 border-y border-border py-12">
                   <div className="flex gap-10 mb-10">
                      {tabs.map(tab => (
                        <button 
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id)}
                          className={`flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-500 pb-2 relative ${activeTab === tab.id ? 'text-primary' : 'text-secondary opacity-40 hover:opacity-100'}`}
                        >
                           {tab.icon}
                           {tab.label}
                           {activeTab === tab.id && <motion.div layoutId="tabUnderline" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-luxury" />}
                        </button>
                      ))}
                   </div>
                   
                   <div className="min-h-[140px]">
                      {activeTab === 'description' && (
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-secondary text-lg font-light leading-relaxed">
                          {product.description}
                        </motion.p>
                      )}
                      {activeTab === 'specs' && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 gap-6 uppercase tracking-extra-widest text-[11px] font-black text-primary">
                           <div className="flex justify-between border-b border-border pb-3"><span>Material</span><span className="text-secondary">{product.material}</span></div>
                           <div className="flex justify-between border-b border-border pb-3"><span>Fit</span><span className="text-secondary">{product.fit}</span></div>
                           <div className="flex justify-between border-b border-border pb-3"><span>Color</span><span className="text-secondary">{product.color}</span></div>
                        </motion.div>
                      )}
                      {activeTab === 'care' && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-background p-8 border-l-4 border-luxury">
                           <p className="text-primary text-xs font-black uppercase tracking-[0.3em] mb-4">Maintenance Protocol:</p>
                           <p className="text-secondary text-sm font-medium leading-loose italic">{product.care}</p>
                        </motion.div>
                      )}
                   </div>
                </div>
              </div>

              {/* Functional Triggers */}
              <div className="space-y-12">
                <div>
                  <div className="flex justify-between items-center mb-8">
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Specify Size</span>
                    <button className="text-[9px] uppercase tracking-[0.4em] text-luxury font-black border-b border-luxury pb-1 hover:text-primary hover:border-primary transition-all">Anatomy Guide</button>
                  </div>
                  <div className="flex flex-wrap gap-5">
                    {product.sizes.map(size => (
                      <button 
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[5rem] h-20 border-2 flex items-center justify-center text-xs font-black transition-all duration-700 uppercase tracking-widest ${selectedSize === size ? 'border-primary bg-primary text-white scale-110 shadow-2xl z-10' : 'border-border text-primary hover:border-primary hover:-translate-y-1'}`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-8">
                  <div className="flex items-center border-2 border-border h-24 sm:w-48 bg-background">
                     <button onClick={() => setQuantity(Math.max(1, quantity-1))} className="flex-1 h-full flex items-center justify-center hover:bg-white transition-colors group">
                        <Minus className="w-5 h-5 group-active:scale-75 transition-transform" />
                     </button>
                     <span className="w-12 text-center font-black text-lg">{quantity}</span>
                     <button onClick={() => setQuantity(quantity+1)} className="flex-1 h-full flex items-center justify-center hover:bg-white transition-colors group">
                        <Plus className="w-5 h-5 group-active:scale-75 transition-transform" />
                     </button>
                  </div>
                  <button 
                    onClick={() => { if(selectedSize) onAddToCart(product, selectedSize, quantity); }}
                    disabled={!selectedSize}
                    className={`flex-grow h-24 px-12 font-black uppercase tracking-[0.5em] text-[10px] flex items-center justify-center gap-6 transition-all shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4)] relative overflow-hidden group ${!selectedSize ? 'bg-secondary/20 cursor-not-allowed opacity-50' : 'bg-primary text-surface hover:bg-luxury hover:-translate-y-2 active:translate-y-0'}`}
                  >
                    <ShoppingBag className="w-6 h-6 group-hover:-translate-y-1 transition-transform z-10" />
                    <span className="relative z-10">{selectedSize ? 'Deploy To Cart' : 'Select Parameters'}</span>
                    <div className="absolute inset-0 bg-luxury transform scale-y-0 group-hover:scale-y-100 transition-transform origin-bottom duration-700" />
                  </button>
                  <button 
                    onClick={() => onToggleWishlist(product)}
                    className={`w-24 h-24 border-2 flex items-center justify-center transition-all duration-700 group ${isWishlisted ? 'border-accent bg-accent text-white shadow-2xl scale-110' : 'border-border text-primary hover:border-primary hover:-translate-y-1'}`}
                  >
                    <Heart className={`w-8 h-8 transition-transform group-active:scale-50 ${isWishlisted ? 'fill-current' : 'stroke-[1.5]'}`} />
                  </button>
                </div>
              </div>

              {/* Brand Signal */}
              <div className="mt-20 pt-10 border-t border-border flex items-center gap-10 opacity-30 grayscale">
                 <div className="flex flex-col items-center gap-2">
                    <Shield className="w-6 h-6" />
                    <span className="text-[8px] font-black uppercase tracking-widest">Secured</span>
                 </div>
                 <div className="flex flex-col items-center gap-2">
                    <Wind className="w-6 h-6" />
                    <span className="text-[8px] font-black uppercase tracking-widest">Breathable</span>
                 </div>
                 <div className="w-px h-10 bg-border"></div>
                 <p className="text-[9px] font-black uppercase tracking-[0.3em] leading-relaxed">Designed in Mumbai.<br/>Crafted for the Global Citizen.</p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProductDetailsModal;
