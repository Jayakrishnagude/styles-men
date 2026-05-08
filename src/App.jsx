import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import AnnouncementBar from './components/AnnouncementBar';
import Hero from './components/Hero';
import CategorySection from './components/CategorySection';
import ProductGrid from './components/ProductGrid';
import FeaturedEditorial from './components/FeaturedEditorial';
import OutfitBuilder from './components/OutfitBuilder';
import TrustSection from './components/TrustSection';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import QuickViewModal from './components/QuickViewModal';
import ProductDetailsModal from './components/ProductDetailsModal';
import { products, categories } from './data/products';

function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [detailsProduct, setDetailsProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');

  // SEO Update
  useEffect(() => {
    document.title = "Style Mens | Premium Men's Clothing Division";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "Style Mens is an elite men-only fashion destination. Curated shirts, pants, jackets, and essentials for the modern citizen.");
    }
  }, []);

  // Persistence (Optional but recommended for premium feel)
  useEffect(() => {
    const savedCart = localStorage.getItem('style-mens-cart');
    const savedWishlist = localStorage.getItem('style-mens-wishlist');
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
  }, []);

  useEffect(() => {
    localStorage.setItem('style-mens-cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('style-mens-wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Logic: Cart
  const addToCart = (product, size, quantity = 1) => {
    const existingIndex = cart.findIndex(item => item.id === product.id && item.selectedSize === size);
    if (existingIndex > -1) {
      const newCart = [...cart];
      newCart[existingIndex].quantity += quantity;
      setCart(newCart);
    } else {
      setCart([...cart, { ...product, selectedSize: size, quantity }]);
    }
    setIsCartOpen(true);
    setQuickViewProduct(null);
    setDetailsProduct(null);
  };

  const updateQuantity = (id, size, newQty) => {
    if (newQty < 1) return removeProduct(id, size);
    setCart(cart.map(item => 
      (item.id === id && item.selectedSize === size) ? { ...item, quantity: newQty } : item
    ));
  };

  const removeProduct = (id, size) => {
    setCart(cart.filter(item => !(item.id === id && item.selectedSize === size)));
  };

  // Logic: Wishlist
  const toggleWishlist = (product) => {
    const isPresent = wishlist.some(item => item.id === product.id);
    if (isPresent) {
      setWishlist(wishlist.filter(item => item.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  const moveToCart = (product) => {
    const size = product.sizes[0] || 'M';
    addToCart(product, size, 1);
    setWishlist(wishlist.filter(item => item.id !== product.id));
  };

  // Logic: Outfit
  const addOutfitToCart = (outfitItems) => {
    let updatedCart = [...cart];
    outfitItems.forEach(outfitItem => {
      const product = products.find(p => p.id === outfitItem.id);
      const existingIndex = updatedCart.findIndex(item => item.id === product.id && item.selectedSize === outfitItem.size);
      if (existingIndex > -1) {
        updatedCart[existingIndex].quantity += 1;
      } else {
        updatedCart.push({ ...product, selectedSize: outfitItem.size, quantity: 1 });
      }
    });
    setCart(updatedCart);
    setIsCartOpen(true);
  };

  return (
    <div className="min-h-screen bg-background font-sans antialiased text-primary selection:bg-luxury selection:text-deep overflow-x-hidden">
      <AnnouncementBar />
      <Navbar 
        onOpenCart={() => setIsCartOpen(true)} 
        onOpenWishlist={() => setIsWishlistOpen(true)}
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        wishlistCount={wishlist.length}
        onSelectCategory={setSelectedCategory}
      />
      
      <main>
        <Hero />
        <CategorySection 
          categories={categories} 
          onSelectCategory={(catName) => {
            setSelectedCategory(catName);
            document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />
        <FeaturedEditorial />
        <ProductGrid 
          products={products} 
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          onOpenDetails={setDetailsProduct}
          onQuickView={setQuickViewProduct}
          onAddToCart={(p) => addToCart(p, p.sizes[0] || 'M', 1)}
          onToggleWishlist={toggleWishlist}
          wishlist={wishlist}
        />
        <OutfitBuilder onAddOutfitToCart={addOutfitToCart} />
        <TrustSection />
        <Newsletter />
      </main>

      <Footer onSelectCategory={setSelectedCategory} />

      {/* Persistence and Portal Layers */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeProduct}
        onCheckout={() => {
           alert('Initializing secure logistics for ' + cart.length + ' pieces. Your premium order is being cataloged.');
           setCart([]);
           setIsCartOpen(false);
        }}
      />

      <WishlistDrawer 
        isOpen={isWishlistOpen} 
        onClose={() => setIsWishlistOpen(false)} 
        wishlist={wishlist}
        onRemove={(id) => setWishlist(wishlist.filter(i => i.id !== id))}
        onMoveToCart={moveToCart}
      />

      <QuickViewModal 
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={addToCart}
        onToggleWishlist={toggleWishlist}
        isWishlisted={quickViewProduct ? wishlist.some(i => i.id === quickViewProduct.id) : false}
      />

      <ProductDetailsModal 
        product={detailsProduct}
        isOpen={!!detailsProduct}
        onClose={() => setDetailsProduct(null)}
        onAddToCart={addToCart}
        onToggleWishlist={toggleWishlist}
        isWishlisted={detailsProduct ? wishlist.some(i => i.id === detailsProduct.id) : false}
      />
    </div>
  );
}

export default App;
