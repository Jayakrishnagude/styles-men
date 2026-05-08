import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ShoppingBag, Sparkles, MoveRight } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';
import { fallbackImage } from '../data/products';

const themes = {
  "Smart Casual": [
    { id: 9, name: "Oxford Formal Shirt", price: 2799, image: "/images/products/shirt_9_1.png", size: "40" },
    { id: 3, name: "Slim Fit Chinos", price: 2999, image: "/images/products/pants_3_1.png", size: "32" }
  ],
  "Streetwear": [
    { id: 2, name: "Oversized Heavyweight T-Shirt", price: 1299, image: "/images/products/tshirt_2_1.png", size: "L" },
    { id: 4, name: "Urban Cargo Pants", price: 3499, image: "/images/products/pants_4_1.png", size: "34" },
    { id: 17, name: "Streetwear Cap", price: 999, image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=1200&q=80", size: "OS" }
  ],
  "Weekend Fit": [
    { id: 14, name: "Casual Checked Shirt", price: 1999, image: "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?auto=format&fit=crop&w=1200&q=80", size: "XL" },
    { id: 11, name: "Relaxed Fit Jeans", price: 3299, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1200&q=80", size: "34" }
  ]
};

const OutfitBuilder = ({ onAddOutfitToCart }) => {
  const [activeTab, setActiveTab] = useState("Smart Casual");

  const total = themes[activeTab].reduce((acc, item) => acc + item.price, 0);

  return (
    <section className="py-48 bg-surface overflow-hidden relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-32 lg:gap-40 items-center">
          
          {/* Intelligence Panel */}
          <div className="w-full lg:w-2/5 relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.1, 0, 0, 1] }}
            >
              <span className="text-accent uppercase tracking-[0.6em] text-[10px] font-black mb-10 block flex items-center gap-6">
                 <Sparkles className="w-5 h-5" />
                 Tactical Pairing
              </span>
              <h2 className="text-6xl md:text-8xl font-serif text-primary mb-16 italic leading-[0.9] tracking-tighter">COMPLETE THE LOOK</h2>
              <p className="text-secondary text-xl font-light leading-relaxed mb-24 max-w-lg italic">
                Strategic garment combinations curated by our lead designers. Precision-selected to ensure high-impact presence in any environment.
              </p>

              {/* Theme Matrix */}
              <div className="flex flex-col gap-6 mb-24">
                {Object.keys(themes).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`relative text-left py-10 px-12 border-2 transition-all duration-700 flex justify-between items-center group overflow-hidden ${activeTab === tab ? 'border-primary bg-primary text-white scale-[1.05] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4)] z-10' : 'border-border text-secondary hover:border-primary hover:text-primary'}`}
                  >
                    <span className="font-black uppercase tracking-[0.3em] text-[11px] relative z-10">{tab}</span>
                    <MoveRight className={`w-6 h-6 transition-all duration-700 relative z-10 ${activeTab === tab ? 'translate-x-0' : '-translate-x-10 opacity-0 group-hover:translate-x-0 group-hover:opacity-30'}`} />
                  </button>
                ))}
              </div>

              {/* Bundle Procurement Card */}
              <div className="bg-background p-12 border-l-[12px] border-luxury shadow-2xl relative overflow-hidden group/bundle">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-luxury/5 rounded-full blur-3xl transform translate-x-16 -translate-y-16" />
                 
                 <div className="flex justify-between items-end mb-12 relative z-10">
                    <div>
                       <span className="text-[10px] font-black uppercase tracking-[0.4em] text-secondary mb-4 block opacity-50">Full Archive Value</span>
                       <span className="text-5xl font-black text-primary tracking-tighter leading-none">{formatCurrency(total)}</span>
                    </div>
                    <div className="text-right">
                       <span className="text-[10px] text-luxury font-black uppercase tracking-[0.3em] bg-white px-4 py-2 shadow-sm border border-luxury/10">Bundle Protocol</span>
                    </div>
                 </div>
                 <button 
                  onClick={() => onAddOutfitToCart(themes[activeTab])}
                  className="w-full bg-primary text-white py-8 font-black uppercase tracking-[0.5em] text-[10px] hover:bg-luxury transition-all duration-700 shadow-2xl flex items-center justify-center gap-8 group overflow-hidden relative"
                 >
                    <ShoppingBag className="w-5 h-5 group-hover:scale-125 transition-all duration-700 z-10" />
                    <span className="relative z-10">Procure Full Outfit</span>
                    <div className="absolute inset-0 bg-luxury transform scale-x-0 group-hover:scale-x-100 transition-transform origin-right duration-700" />
                 </button>
              </div>
            </motion.div>
          </div>

          {/* Tactical Visual Canvas */}
          <div className="w-full lg:w-3/5 h-[700px] md:h-[900px] relative flex items-center justify-center group perspective-2000">
             {/* Kinetic Orbitals */}
             <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
               className="absolute inset-0 border-[1px] border-luxury/10 rounded-full scale-125 opacity-40 pointer-events-none"
             />
             <motion.div 
               animate={{ rotate: -360 }}
               transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
               className="absolute inset-20 border-[1px] border-luxury/5 rounded-full scale-110 opacity-30 pointer-events-none"
             />

             <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, scale: 0.8, rotateY: 45, x: 100 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0, x: 0 }}
                  exit={{ opacity: 0, scale: 1.2, rotateY: -45, x: -100 }}
                  transition={{ duration: 1.5, ease: [0.1, 0, 0, 1] }}
                  className="relative w-full h-full flex items-center justify-center preserve-3d"
                >
                   {themes[activeTab].map((item, idx) => (
                     <motion.div
                       key={item.id}
                       animate={{ 
                         y: [0, idx % 2 === 0 ? -40 : 40, 0],
                         rotateX: [idx % 2 === 0 ? 5 : -5, idx % 2 === 0 ? -5 : 5, idx % 2 === 0 ? 5 : -5],
                         rotateZ: [idx % 2 === 0 ? 2 : -2, idx % 2 === 0 ? -2 : 2, idx % 2 === 0 ? 2 : -2]
                       }}
                       transition={{ 
                         duration: 8 + (idx * 2), 
                         repeat: Infinity, 
                         ease: "easeInOut" 
                       }}
                       className="absolute bg-surface p-6 shadow-[0_60px_120px_-30px_rgba(0,0,0,0.35)] border border-border group/card cursor-pointer"
                       style={{ 
                         width: 320 + (idx * 80), 
                         left: 10 + (idx * 30) + '%', 
                         top: 10 + (idx * 20) + '%',
                         zIndex: 30 - idx,
                         transformStyle: "preserve-3d"
                       }}
                     >
                        <div className="relative aspect-[3/4] overflow-hidden mb-8 shadow-inner">
                           <img 
                            src={item.image} 
                            alt={item.name} 
                            onError={(e) => { e.target.src = fallbackImage; }}
                            className="w-full h-full object-cover transition-all duration-[3s] group-hover/card:scale-110 grayscale-[30%] group-hover/card:grayscale-0" 
                           />
                           <div className="absolute inset-0 bg-primary/0 group-hover/card:bg-primary/20 transition-all duration-1000 flex items-center justify-center">
                              <Plus className="text-white w-12 h-12 opacity-0 group-hover/card:opacity-100 transition-all scale-50 group-hover/card:scale-100 duration-700" />
                           </div>
                        </div>
                        <div className="flex justify-between items-center">
                           <div className="flex flex-col gap-2">
                              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-secondary/30 block">Element {idx + 1}</span>
                              <h4 className="text-base font-serif italic text-primary tracking-tight line-clamp-1">{item.name}</h4>
                           </div>
                           <div className="text-right">
                              <span className="text-lg font-black text-primary tracking-tighter block">{formatCurrency(item.price)}</span>
                              <span className="text-[9px] font-black text-luxury uppercase tracking-widest">{item.size}</span>
                           </div>
                        </div>
                        
                        {/* 3D Depth Decoration */}
                        <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-luxury/5 -z-10 blur-xl group-hover/card:bg-luxury/20 transition-colors" />
                     </motion.div>
                   ))}
                </motion.div>
             </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};

export default OutfitBuilder;
