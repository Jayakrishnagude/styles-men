import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingBag, Trash2, ArrowLeft, Sparkles } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';
import { fallbackImage } from '../data/products';

const WishlistDrawer = ({ isOpen, onClose, wishlist, onRemove, onMoveToCart }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-deep/80 backdrop-blur-md z-[2000]"
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 45, stiffness: 450 }}
            className="fixed top-0 left-0 h-full w-full max-w-lg bg-surface z-[2100] shadow-[0_0_120px_rgba(0,0,0,0.6)] flex flex-col"
          >
            {/* Elite Header */}
            <div className="p-12 border-b border-border flex items-center justify-between bg-surface sticky top-0 z-20">
              <button onClick={onClose} className="p-4 hover:bg-background rounded-full transition-all duration-700 group active:scale-90" aria-label="Go Back">
                <ArrowLeft className="w-8 h-8 group-hover:-translate-x-2 transition-transform duration-700" />
              </button>
              <div className="flex flex-col items-end">
                <span className="text-luxury uppercase tracking-[0.5em] text-[9px] font-black mb-2 flex items-center gap-2">
                   <Sparkles className="w-3 h-3" />
                   Style Archive
                </span>
                <h2 className="text-3xl font-serif italic text-primary leading-none tracking-tight">WISHLIST ({wishlist.length})</h2>
              </div>
            </div>

            {/* Archive Content */}
            <div className="flex-1 overflow-y-auto p-12 flex flex-col gap-12 scrollbar-hide">
              {wishlist.length > 0 ? (
                wishlist.map((item) => (
                  <motion.div 
                    layout
                    key={item.id} 
                    className="flex gap-10 group"
                  >
                    <div className="w-32 aspect-[3/4] bg-background relative overflow-hidden flex-shrink-0 shadow-xl group-hover:shadow-2xl transition-all duration-700">
                      <img 
                        src={item.image1} 
                        alt={item.name} 
                        onError={(e) => { e.target.src = fallbackImage; }}
                        className="w-full h-full object-cover transition-all duration-[1.2s] group-hover:scale-110" 
                      />
                      <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors" />
                    </div>
                    <div className="flex flex-col flex-1 py-1">
                      <div className="flex justify-between items-start mb-5">
                        <div className="flex flex-col gap-1">
                           <span className="text-[9px] font-black uppercase tracking-[0.3em] text-secondary/40">{item.category}</span>
                           <h3 className="text-[13px] font-black text-primary leading-tight uppercase tracking-tight line-clamp-2">{item.name}</h3>
                        </div>
                        <button 
                          onClick={() => onRemove(item.id)} 
                          className="text-secondary/20 hover:text-accent transition-colors p-2"
                          aria-label="Remove Piece"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      
                      <p className="text-[10px] font-bold text-secondary uppercase tracking-[0.2em] mb-8 italic">
                         Added on {new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                      </p>

                      <div className="flex items-center justify-between mt-auto">
                        <span className="text-2xl font-black text-primary tracking-tighter">{formatCurrency(item.price)}</span>
                        <button 
                          onClick={() => onMoveToCart(item)}
                          className="bg-primary text-white p-4 shadow-2xl hover:bg-luxury hover:-translate-y-2 transition-all group/btn active:scale-90"
                          aria-label="Procure Piece"
                        >
                          <ShoppingBag className="w-5 h-5 group-hover/btn:-rotate-12 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-24">
                  <div className="relative mb-12">
                     <Heart className="w-24 h-24 text-border stroke-[0.5]" />
                     <motion.div 
                      animate={{ scale: [1, 1.4, 1] }}
                      transition={{ duration: 5, repeat: Infinity }}
                      className="absolute -top-4 -right-4 w-16 h-16 bg-accent/5 rounded-full blur-2xl"
                     />
                  </div>
                  <h3 className="text-3xl font-serif text-primary mb-6 italic tracking-tight uppercase">ARCHIVE IS VACANT</h3>
                  <p className="text-secondary text-base font-medium mb-16 max-w-[240px] leading-relaxed uppercase tracking-widest opacity-60">Preserve your favorite garments here for future procurement.</p>
                  <button onClick={onClose} className="bg-primary text-white px-16 py-7 text-[10px] font-black uppercase tracking-[0.5em] hover:bg-luxury transition-all shadow-2xl">
                    Explore Shop
                  </button>
                </div>
              )}
            </div>

            {/* Footer Prompt */}
            {wishlist.length > 0 && (
               <div className="p-12 border-t border-border bg-background/50 text-center">
                  <p className="text-[9px] font-black uppercase tracking-[0.4em] text-secondary opacity-40">
                     Elite Curation • Secured Selection
                  </p>
               </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default WishlistDrawer;
