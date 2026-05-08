import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, ArrowRight, Minus, Plus, CreditCard } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';
import { fallbackImage } from '../data/products';

const CartDrawer = ({ isOpen, onClose, cart, onUpdateQuantity, onRemove, onCheckout }) => {
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-deep/80 backdrop-blur-md z-[2000]"
          />
          {/* Slider Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 45, stiffness: 450 }}
            className="fixed top-0 right-0 h-full w-full max-w-lg bg-surface z-[2100] shadow-[0_0_120px_rgba(0,0,0,0.6)] flex flex-col"
          >
            {/* Header */}
            <div className="p-12 border-b border-border flex items-center justify-between bg-surface sticky top-0 z-20">
              <div className="flex flex-col">
                <span className="text-luxury uppercase tracking-[0.5em] text-[9px] font-black mb-2">Procurement Bag</span>
                <h2 className="text-3xl font-serif italic text-primary leading-none tracking-tight">YOUR ARCHIVE ({cart.reduce((a, b) => a + b.quantity, 0)})</h2>
              </div>
              <button onClick={onClose} className="p-4 hover:bg-background rounded-full transition-all duration-700 group active:scale-90">
                <X className="w-8 h-8 group-hover:rotate-90 transition-transform duration-700" />
              </button>
            </div>

            {/* Inventory List */}
            <div className="flex-1 overflow-y-auto p-12 flex flex-col gap-12 scrollbar-hide">
              {cart.length > 0 ? (
                cart.map((item) => (
                  <motion.div 
                    layout
                    key={`${item.id}-${item.selectedSize}`} 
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
                          onClick={() => onRemove(item.id, item.selectedSize)} 
                          className="text-secondary/20 hover:text-accent transition-colors p-2"
                          aria-label="Remove Piece"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                      
                      <div className="flex items-center gap-4 mb-8">
                        <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1.5 bg-background border border-border shadow-sm text-primary">{item.selectedSize}</span>
                        <div className="w-1 h-1 bg-border rounded-full" />
                        <span className="text-[10px] font-bold text-secondary uppercase tracking-[0.2em]">{item.fit}</span>
                      </div>

                      <div className="flex items-center justify-between mt-auto">
                        <div className="flex items-center border border-border bg-background shadow-inner">
                          <button onClick={() => onUpdateQuantity(item.id, item.selectedSize, item.quantity - 1)} className="w-10 h-10 flex items-center justify-center hover:bg-white transition-colors text-sm font-black">-</button>
                          <span className="w-12 text-center text-[11px] font-black">{item.quantity}</span>
                          <button onClick={() => onUpdateQuantity(item.id, item.selectedSize, item.quantity + 1)} className="w-10 h-10 flex items-center justify-center hover:bg-white transition-colors text-sm font-black">+</button>
                        </div>
                        <span className="text-xl font-black text-primary tracking-tighter">{formatCurrency(item.price * item.quantity)}</span>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-24">
                  <div className="relative mb-12">
                     <ShoppingBag className="w-24 h-24 text-border stroke-[0.5]" />
                     <motion.div 
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="absolute -top-4 -right-4 w-12 h-12 bg-luxury/10 rounded-full blur-xl"
                     />
                  </div>
                  <h3 className="text-3xl font-serif text-primary mb-6 italic tracking-tight uppercase">ARCHIVE IS EMPTY</h3>
                  <p className="text-secondary text-base font-medium mb-16 max-w-[240px] leading-relaxed uppercase tracking-widest opacity-60">Begin your procurement process and build your signature wardrobe.</p>
                  <button onClick={onClose} className="bg-primary text-white px-16 py-7 text-[10px] font-black uppercase tracking-[0.5em] hover:bg-luxury transition-all shadow-2xl">
                    View Collections
                  </button>
                </div>
              )}
            </div>

            {/* Procurement Summary */}
            {cart.length > 0 && (
              <div className="p-12 border-t border-border bg-background shadow-[0_-20px_40px_-10px_rgba(0,0,0,0.05)]">
                <div className="flex justify-between items-end mb-12">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-secondary mb-4">Total Value</span>
                    <span className="text-5xl font-black text-primary tracking-tighter leading-none">{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="text-right">
                     <div className="flex items-center gap-3 justify-end text-luxury mb-2">
                        <CreditCard className="w-4 h-4" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Insured Logistics</span>
                     </div>
                     <p className="text-[10px] text-secondary font-bold uppercase tracking-[0.2em] leading-relaxed">
                        Complimentary shipping<br/>on elite orders above ₹999
                     </p>
                  </div>
                </div>
                
                <button onClick={onCheckout} className="w-full bg-primary text-white py-10 font-black uppercase tracking-[0.5em] text-[11px] hover:bg-luxury transition-all duration-700 flex items-center justify-center gap-8 group shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)] overflow-hidden relative">
                  <span className="relative z-10">Proceed To Logistics</span>
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-4 transition-transform duration-700 z-10" />
                  <div className="absolute inset-0 bg-luxury transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-[0.1, 0, 0, 1]" />
                </button>
                
                <div className="mt-10 flex justify-center items-center gap-8 opacity-20 grayscale pointer-events-none">
                   <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4" alt="Visa Secured" />
                   <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-4" alt="Mastercard" />
                   <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-4" alt="PayPal" />
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
