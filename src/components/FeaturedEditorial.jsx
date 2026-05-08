import React from 'react';
import { motion } from 'framer-motion';
import { fallbackImage } from '../data/products';

const FeaturedEditorial = () => {
  return (
    <section className="bg-deep text-surface overflow-hidden relative">
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Visual Anchor */}
        <div className="w-full lg:w-3/5 relative min-h-[70vh] lg:min-h-0 overflow-hidden group">
          <motion.img 
            initial={{ scale: 1.3 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.5, ease: [0.1, 0, 0, 1] }}
            src="/images/products/denim overshirt front.avif" 
            alt="Male Campaign Editorial" 
            loading="lazy"
            onError={(e) => { e.target.src = fallbackImage; }}
            className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-[3s] group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-deep/60 via-transparent to-transparent lg:from-deep/30" />
          
          {/* Floating Data Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 1.2 }}
            className="absolute top-20 right-20 w-40 h-40 rounded-full border border-white/20 backdrop-blur-3xl flex flex-col items-center justify-center text-center p-4 hidden xl:flex"
          >
            <span className="text-luxury text-[8px] font-black uppercase tracking-widest mb-2">Heritage</span>
            <span className="text-white font-serif text-3xl italic">1992</span>
            <div className="w-8 h-[1px] bg-white/20 my-2" />
            <span className="text-white/40 text-[7px] font-black uppercase tracking-widest leading-tight">Mastering The<br/>Masculine Form</span>
          </motion.div>
        </div>

        {/* Narrative Section */}
        <div className="w-full lg:w-2/5 flex items-center justify-center p-12 md:p-24 lg:p-32 bg-deep relative overflow-hidden">
          {/* Subtle Kinetic Background */}
          <motion.div 
            animate={{ 
              rotate: 360,
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute -right-1/4 -bottom-1/4 w-full h-full border border-white/5 rounded-full blur-3xl pointer-events-none"
          />

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="max-w-xl relative z-10"
          >
            <div className="flex items-center gap-10 mb-12">
              <span className="w-20 h-[1px] bg-luxury"></span>
              <span className="text-luxury uppercase tracking-[0.5em] text-[10px] font-black">Brand Ethos</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-serif mb-12 text-white leading-[1] italic tracking-tight">
              BUILT FOR EVERYDAY CONFIDENCE
            </h2>
            <p className="text-[#888] text-xl md:text-2xl mb-20 font-light leading-relaxed">
              We don't just make clothes; we engineer armor for the modern world. Our garments are built with surgical precision to ensure you move through life with absolute certainty.
            </p>
            <button className="group relative overflow-hidden border border-luxury text-luxury px-16 py-8 font-black uppercase tracking-[0.4em] text-[10px] hover:text-deep transition-colors duration-700">
              <span className="relative z-10">Discover Our Legacy</span>
              <div className="absolute inset-0 bg-luxury transform translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[0.2, 0, 0, 1]" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedEditorial;
