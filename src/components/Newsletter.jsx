import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <section className="py-32 bg-deep text-surface overflow-hidden relative border-t border-white/5">
      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <span className="text-luxury uppercase tracking-[0.5em] text-[10px] font-black mb-8 block">Exclusive Access</span>
          <h2 className="text-5xl md:text-7xl font-serif mb-10 text-white tracking-tight italic">JOIN THE STYLE MENS ELITE</h2>
          <p className="text-[#888] mb-16 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Sign up to stay ahead of the curve. Be the first to receive collection drops, limited-run alerts, and curated style insights.
          </p>

          <form onSubmit={handleSubmit} className="max-w-lg mx-auto flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              required
              placeholder="Your email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-grow bg-white/5 border border-white/10 px-8 py-5 focus:outline-none focus:border-luxury transition-all text-white placeholder:text-white/20 text-sm font-medium tracking-wide"
            />
            <button className="bg-white text-primary px-12 py-5 font-black uppercase tracking-[0.3em] text-[10px] hover:bg-luxury hover:text-deep transition-all duration-500 shadow-2xl">
              Subscribe
            </button>
          </form>

          <AnimatePresence>
            {submitted && (
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-10 text-luxury font-black tracking-extra-widest text-[10px] uppercase"
              >
                Registration Successful. Welcome to the Inner Circle.
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
