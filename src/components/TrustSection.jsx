import React from 'react';
import { ShieldCheck, RefreshCw, CreditCard, Truck } from 'lucide-react';
import { motion } from 'framer-motion';

const TrustSection = () => {
  const trusts = [
    { icon: <ShieldCheck className="w-10 h-10" />, title: "100% Original", desc: "Sourced directly from heritage mills" },
    { icon: <RefreshCw className="w-10 h-10" />, title: "Easy Returns", desc: "No-questions-asked 14-day policy" },
    { icon: <CreditCard className="w-10 h-10" />, title: "Secure Payments", desc: "Industry-leading SSL encryption" },
    { icon: <Truck className="w-10 h-10" />, title: "Fast Delivery", desc: "Next-day dispatch for all metro cities" }
  ];

  return (
    <section className="py-24 bg-surface border-y border-border">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8">
          {trusts.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="mb-8 text-luxury transform group-hover:scale-110 transition-transform duration-500 ease-out">
                {item.icon}
              </div>
              <h4 className="text-[11px] font-black uppercase tracking-extra-widest text-primary mb-4">{item.title}</h4>
              <p className="text-[13px] text-secondary leading-relaxed max-w-[200px] font-medium">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
