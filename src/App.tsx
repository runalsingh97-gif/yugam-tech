import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ShoppingCart } from './components/ShoppingCart';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { TrustBadges } from './components/TrustBadges';
import { Ecosystem } from './components/Ecosystem';
import { DealsSection } from './components/DealsSection';
import { SupportModal } from './components/SupportModal';
import { Footer } from './components/Footer';

import { PRODUCTS } from './data/products';
import { Product, CartItem, OrderDetails } from './types';
import { SlidersHorizontal, Sparkles, CheckCircle2, Heart, X, ShoppingBag } from 'lucide-react';

export default function App() {
  const [products] = useState<Product[]>(PRODUCTS);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Cart & Wishlist state
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { product: PRODUCTS[0], quantity: 1 } // Pre-load flagship product for smooth demo
  ]);
  const [wishlist, setWishlist] = useState<string[]>(['yugam-vision-air']);

  // Modals state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isSupportOpen, setIsSupportOpen] = useState<boolean>(false);
  const [completedOrder, setCompletedOrder] = useState<OrderDetails | null>(null);
  const [discountAmount, setDiscountAmount] = useState<number>(0);

  // Toast feedback state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Filtered Products
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      const matchesSearch = searchQuery.trim() === '' || 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategory, searchQuery]);

  // Cart operations
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast(`Added ${quantity}x ${product.name} to Cart!`);
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCartItems(prev =>
      prev
        .map(item => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  // Wishlist operations
  const handleToggleWishlist = (product: Product) => {
    setWishlist(prev => {
      if (prev.includes(product.id)) {
        showToast(`Removed ${product.name} from Wishlist`);
        return prev.filter(id => id !== product.id);
      } else {
        showToast(`Saved ${product.name} to Wishlist`);
        return [...prev, product.id];
      }
    });
  };

  // Checkout trigger
  const handleProceedToCheckout = (discount: number) => {
    setDiscountAmount(discount);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  // Order completed
  const handleOrderSuccess = (orderDetails: OrderDetails) => {
    setCompletedOrder(orderDetails);
    setIsCheckoutOpen(false);
    setCartItems([]);
  };

  // Smooth Navigation Handler
  const handleNavigateSection = (sectionId: string) => {
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const categories = ['All', 'Audio', 'AR/VR', 'Peripherals', 'Laptops', 'Wearables', 'Accessories'];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Toast Alert Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-cyan-500/50 text-slate-100 px-4 py-3 rounded-2xl shadow-2xl shadow-cyan-500/20 flex items-center gap-3 animate-fade-in font-mono text-xs">
          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Bar */}
      <Header
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenSupport={() => setIsSupportOpen(true)}
        onSelectProduct={(product) => setSelectedProduct(product)}
        products={products}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNavigateSection={handleNavigateSection}
      />

      {/* Hero Section */}
      <Hero
        flagshipProduct={products[0]}
        onExploreProduct={(p) => setSelectedProduct(p)}
        onAddToCart={handleAddToCart}
        onNavigateSection={handleNavigateSection}
      />

      {/* Trust Badges Bar */}
      <TrustBadges />

      {/* Products Catalog Section */}
      <section id="products" className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold uppercase mb-2">
              <Sparkles className="w-3.5 h-3.5" /> High-Tech Collection
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-sans">
              Explore YUGAM Hardware
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Fictional next-generation electronics priced realistically in Indian Rupee (₹).
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all shrink-0 border ${
                  activeCategory === category
                    ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-lg shadow-cyan-500/20'
                    : 'bg-slate-900/90 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-slate-900/50 rounded-3xl border border-slate-800 space-y-3">
            <SlidersHorizontal className="w-10 h-10 text-slate-600 mx-auto" />
            <p className="text-base font-bold text-slate-300">No products found matching "{searchQuery}"</p>
            <p className="text-xs text-slate-500">Try clearing your search query or selecting a different category filter.</p>
            <button
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="mt-2 px-4 py-2 bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded-xl text-xs font-mono font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isInWishlist={wishlist.includes(product.id)}
                isInCart={cartItems.some(i => i.product.id === product.id)}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                onQuickView={(p) => setSelectedProduct(p)}
              />
            ))}
          </div>
        )}

      </section>

      {/* Yugam High-Tech Ecosystem Showcase */}
      <Ecosystem />

      {/* Deals & Flash Sales */}
      <DealsSection
        products={products}
        onAddToCart={handleAddToCart}
        onQuickView={(p) => setSelectedProduct(p)}
      />

      {/* Footer */}
      <Footer
        onNavigateSection={handleNavigateSection}
        onOpenSupport={() => setIsSupportOpen(true)}
      />

      {/* Modals & Overlays */}
      <ProductDetailModal
        product={selectedProduct}
        isInWishlist={selectedProduct ? wishlist.includes(selectedProduct.id) : false}
        isInCart={selectedProduct ? cartItems.some(i => i.product.id === selectedProduct.id) : false}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        onBuyNow={(p) => {
          setSelectedProduct(null);
          setIsCartOpen(true);
        }}
      />

      <ShoppingCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveFromCart}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        discountAmount={discountAmount}
        onOrderSuccess={handleOrderSuccess}
      />

      <OrderSuccessModal
        orderDetails={completedOrder}
        onClose={() => setCompletedOrder(null)}
      />

      <SupportModal
        isOpen={isSupportOpen}
        onClose={() => setIsSupportOpen(false)}
      />

      {/* Wishlist Modal Overlay */}
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
          <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-6 space-y-4 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-purple-400 fill-current" />
                <h3 className="text-lg font-bold text-white font-sans">Saved Wishlist Items</h3>
              </div>
              <button onClick={() => setIsWishlistOpen(false)} className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto space-y-3 flex-1 pr-1">
              {wishlist.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-10 font-mono">No saved wishlist items yet.</p>
              ) : (
                products
                  .filter(p => wishlist.includes(p.id))
                  .map(p => (
                    <div key={p.id} className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-3">
                      <img src={p.image} alt={p.name} className="w-14 h-14 object-cover rounded-xl bg-slate-900" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-white truncate">{p.name}</p>
                        <p className="text-xs text-slate-400 font-mono">₹{p.price.toLocaleString('en-IN')}</p>
                      </div>
                      <button
                        onClick={() => handleAddToCart(p)}
                        className="px-3 py-1.5 rounded-xl bg-cyan-500 text-slate-950 font-mono text-xs font-bold hover:bg-cyan-400"
                      >
                        Add to Cart
                      </button>
                      <button
                        onClick={() => handleToggleWishlist(p)}
                        className="p-1.5 text-slate-500 hover:text-rose-400"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
