import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { fallbackImage } from '../data/products';

const Hero = () => {
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 800], [0, 150]);
  const opacityFade = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center bg-background overflow-hidden pt-24">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <motion.img 
          style={{ y: yParallax, opacity: opacityFade }}
          src="/images/products/linen resort shirt front.avif" 
          alt="Premium Men's Fashion Campaign" 
          fetchPriority="high"
          onError={(e) => { e.target.src = fallbackImage; }}
          className="w-full h-full object-cover object-top opacity-20 grayscale-[40%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 items-center gap-24">
        {/* Brand Narrative */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5, ease: [0.1, 0, 0, 1] }}
        >
          <div className="flex items-center gap-10 mb-12">
            <span className="w-16 h-[2px] bg-accent"></span>
            <span className="text-accent uppercase tracking-[0.6em] text-[10px] font-black">Elite Curation • Men's Division</span>
          </div>
          <h1 className="text-7xl md:text-9xl lg:text-[11rem] font-serif text-primary leading-[0.8] mb-14 italic tracking-tighter">
            DRESS SHARP.<br/>MOVE CONFIDENT.
          </h1>
          <p className="text-[#444] text-xl md:text-3xl font-light mb-20 max-w-lg leading-relaxed italic">
            Premium everyday essentials crafted with architectural precision for the modern man.
          </p>
          <div className="flex flex-col sm:flex-row gap-8">
            <button 
              onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-primary text-surface px-16 py-7 font-black uppercase tracking-[0.4em] text-[10px] hover:bg-luxury transition-all duration-700 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.4)] hover:-translate-y-2 active:translate-y-0"
            >
              Shop Collection
            </button>
            <button 
              onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
              className="border-2 border-primary text-primary px-16 py-7 font-black uppercase tracking-[0.4em] text-[10px] hover:bg-primary hover:text-surface transition-all duration-700 hover:-translate-y-1 active:translate-y-0"
            >
              New Arrivals
            </button>
          </div>
        </motion.div>

        {/* 3D Visual Preview */}
        <div className="hidden lg:block relative h-[800px] perspective-1000">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 150, rotateY: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0, rotateY: 0 }}
            transition={{ delay: 0.6, duration: 2, ease: [0.2, 0, 0, 1] }}
            className="relative h-full flex items-center justify-center preserve-3d"
          >
            {/* Ambient Depth Elements */}
            <div className="absolute inset-0 bg-luxury/10 rounded-full blur-[150px] transform scale-125 -z-10" />

            {/* Primary Hero Card */}
            <motion.div
              animate={{ 
                y: [0, -30, 0],
                rotateX: [0, 5, 0],
                rotateY: [0, -5, 0]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-20 w-[450px] aspect-[3/4] bg-surface p-5 shadow-[0_80px_120px_-30px_rgba(0,0,0,0.3)] border border-border group overflow-hidden"
            >
              <img 
                src="/images/products/utility overshirt front.avif" 
                alt="Signature Oxford Shirt" 
                fetchPriority="high"
                onError={(e) => { e.target.src = fallbackImage; }}
                className="w-full h-full object-cover transition-all duration-[2.5s] ease-out group-hover:scale-110"
              />
              <div className="absolute bottom-12 left-12 right-12 bg-surface/95 backdrop-blur-3xl p-10 border border-border shadow-2xl">
                 <span className="text-luxury text-[9px] font-black uppercase tracking-[0.4em] block mb-3">Signature Piece</span>
                 <h3 className="text-primary font-serif text-3xl italic tracking-tight">The Heritage Oxford</h3>
                 <div className="w-12 h-[1px] bg-luxury mt-4" />
              </div>
            </motion.div>

            {/* Background Accent Card */}
            <motion.div
              animate={{ 
                y: [0, 40, 0],
                x: [0, 20, 0],
                rotateZ: [-15, -10, -15]
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-32 top-32 z-10 w-[280px] aspect-[3/4] bg-surface p-4 shadow-2xl border border-border transform -rotate-15 group opacity-80"
            >
              <img 
                src="/images/products/urban cargo pants front.avif" 
                alt="Elite Chinos" 
                loading="lazy"
                onError={(e) => { e.target.src = fallbackImage; }}
                className="w-full h-full object-cover grayscale-[50%] group-hover:grayscale-0 transition-all duration-1000"
              />
            </motion.div>

            {/* Foreground Accent Card */}
            <motion.div
              animate={{ 
                y: [0, -50, 0],
                x: [0, -30, 0],
                rotateZ: [10, 15, 10]
              }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-16 bottom-32 z-30 w-[220px] aspect-square bg-luxury p-1 shadow-2xl transform rotate-10 overflow-hidden"
            >
              <img 
                src="/images/products/classic baseball cap angle.avif" 
                alt="Precision Cap" 
                loading="lazy"
                onError={(e) => { e.target.src = fallbackImage; }}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
