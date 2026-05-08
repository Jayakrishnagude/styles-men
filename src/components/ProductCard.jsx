import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';
import { fallbackImage } from '../data/products';

const ProductCard = ({ product, onOpenDetails, onQuickView, onAddToCart, onToggleWishlist, isWishlisted }) => {
  const [isHovered, setIsHovered] = useState(false);

  // 3D Tilt Integration
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative flex flex-col bg-surface shadow-sm hover:shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] transition-all duration-700 ease-out cursor-pointer"
      onClick={() => onOpenDetails(product)}
    >
      {/* Product Viewport */}
      <div className="relative aspect-[3/4] overflow-hidden bg-background">
        {/* Editorial Badges */}
        {product.tag && (
          <div className="absolute top-6 left-6 z-20 bg-primary text-surface text-[9px] font-black uppercase tracking-[0.3em] px-4 py-2 shadow-2xl">
            {product.tag}
          </div>
        )}

        {/* Cinematic Icons Overlay */}
        <div className="absolute top-6 right-6 z-30 flex flex-col gap-4">
          <button 
            onClick={(e) => { e.stopPropagation(); onToggleWishlist(product); }}
            className={`p-3.5 rounded-full shadow-2xl transition-all duration-500 transform translate-x-20 group-hover:translate-x-0 ${isWishlisted ? 'bg-accent text-white scale-110 shadow-[0_10px_20px_rgba(139,30,45,0.4)]' : 'bg-surface text-primary hover:bg-primary hover:text-white'}`}
            aria-label="Toggle Wishlist"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : 'stroke-[1.5]'}`} />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onQuickView(product); }}
            className="p-3.5 bg-surface text-primary rounded-full shadow-2xl hover:bg-primary hover:text-white transition-all duration-500 delay-[0.05s] transform translate-x-20 group-hover:translate-x-0"
            aria-label="Quick View"
          >
            <Eye className="w-4 h-4 stroke-[1.5]" />
          </button>
          <button 
            className="p-3.5 bg-surface text-primary rounded-full shadow-2xl hover:bg-primary hover:text-white transition-all duration-500 delay-[0.1s] transform translate-x-20 group-hover:translate-x-0 lg:hidden"
            aria-label="View Details"
          >
            <Eye className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>

        {/* Dual State Visuals */}
        <motion.img 
          src={isHovered ? product.image2 : product.image1} 
          alt={product.name}
          loading="lazy"
          onError={(e) => { e.target.src = fallbackImage; }}
          className="w-full h-full object-cover transition-all duration-[1.5s] cubic-bezier(0.2, 0, 0, 1) group-hover:scale-110"
        />

        {/* Master Action Plate */}
        <div className="absolute inset-x-0 bottom-0 p-6 translate-y-full group-hover:translate-y-0 transition-all duration-700 ease-out z-20">
          <button 
            onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
            className="w-full bg-primary text-surface py-5 text-[10px] font-black uppercase tracking-[0.4em] hover:bg-luxury transition-all flex items-center justify-center gap-4 shadow-2xl group/btn overflow-hidden relative"
          >
            <ShoppingBag className="w-4 h-4 group-hover/btn:-translate-y-1 transition-transform z-10" />
            <span className="relative z-10">Instant Procurement</span>
            <div className="absolute inset-0 bg-luxury transform scale-x-0 group-hover/btn:scale-x-100 transition-transform origin-left duration-500" />
          </button>
        </div>
      </div>

      {/* Narrative Plate */}
      <div className="p-8 bg-surface border-t border-border" style={{ transform: "translateZ(40px)" }}>
        <div className="flex justify-between items-start mb-5">
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-secondary/50 group-hover:text-luxury transition-colors">{product.category}</span>
          <div className="flex items-center gap-2 bg-background px-2.5 py-1 rounded-sm border border-border/50">
             <span className="text-[10px] font-black text-primary">{product.rating}</span>
             <svg className="w-3 h-3 text-luxury fill-current" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          </div>
        </div>
        <h3 className="text-lg font-serif italic text-primary mb-6 tracking-tight group-hover:text-luxury transition-colors duration-700">{product.name}</h3>
        <div className="flex items-center gap-5">
          <span className="text-2xl font-black text-primary tracking-tighter">{formatCurrency(product.price)}</span>
          {product.oldPrice && (
            <span className="text-sm text-secondary line-through opacity-30 font-medium tracking-widest">{formatCurrency(product.oldPrice)}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
