import React, { useState } from 'react';
import { Search, ShoppingBag, Heart, Menu, X, Cpu, Sparkles, SlidersHorizontal, ChevronRight } from 'lucide-react';
import { Product } from '../types';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenSupport: () => void;
  onSelectProduct: (product: Product) => void;
  products: Product[];
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenSupport,
  onSelectProduct,
  products,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onNavigateSection
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // Search autocomplete results
  const searchResults = searchQuery.trim()
    ? products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 4)
    : [];

  return (
    <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 transition-all duration-200">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-cyan-950 via-slate-900 to-purple-950 text-xs py-1.5 px-4 text-center text-slate-300 border-b border-cyan-500/10 flex items-center justify-center gap-2">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-medium">
          <Sparkles className="w-3 h-3 animate-pulse" /> FUTURE DELIVERED
        </span>
        <span>Free Express Shipping Across India on All Prepaid Orders above ₹1,999!</span>
        <span className="hidden md:inline-block text-cyan-400 font-mono text-[11px] ml-2">Code: YUGAM10 for 10% OFF</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20 gap-4">
          
          {/* Logo */}
          <button 
            onClick={() => onNavigateSection('hero')}
            className="flex items-center gap-2.5 group text-left focus:outline-none"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 via-indigo-600 to-purple-600 p-[1px] shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all">
              <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
                <Cpu className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cyan-400 rounded-full animate-ping" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cyan-400 rounded-full" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl md:text-2xl tracking-wider text-white font-mono">YUGAM</span>
                <span className="font-bold text-xs px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 font-mono">TECH</span>
              </div>
              <p className="text-[10px] text-slate-400 tracking-widest uppercase font-sans">Future Delivered</p>
            </div>
          </button>

          {/* Desktop Search Bar */}
          <div className="hidden lg:block relative flex-1 max-w-md">
            <div className={`relative flex items-center rounded-xl bg-slate-900/90 border transition-all duration-200 ${
              isSearchFocused ? 'border-cyan-500/60 ring-2 ring-cyan-500/20 bg-slate-900' : 'border-slate-800 hover:border-slate-700'
            }`}>
              <Search className="w-4 h-4 text-slate-400 ml-3.5 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                placeholder="Search AR glasses, AI earbuds, mechanical keyboards..."
                className="w-full py-2.5 pl-2.5 pr-4 bg-transparent text-sm text-slate-200 placeholder-slate-500 focus:outline-none font-sans"
              />
              {searchQuery && (
                <button 
                  onClick={() => onSearchChange('')}
                  className="mr-2.5 p-1 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Quick Search Preview Dropdown */}
            {isSearchFocused && searchResults.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-2 z-50 divide-y divide-slate-800/50">
                <div className="px-3 py-1.5 text-[11px] font-mono text-cyan-400 uppercase tracking-wider">Product Matches</div>
                {searchResults.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => {
                      onSelectProduct(product);
                      setIsSearchFocused(false);
                    }}
                    className="w-full flex items-center gap-3 p-2 hover:bg-slate-800/60 rounded-xl transition-colors text-left group"
                  >
                    <img src={product.image} alt={product.name} className="w-10 h-10 object-cover rounded-lg bg-slate-950 border border-slate-800" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-200 group-hover:text-cyan-400 transition-colors truncate">{product.name}</p>
                      <p className="text-xs text-slate-400 truncate">{product.category} • ₹{product.price.toLocaleString('en-IN')}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => onNavigateSection('products')}
              className="text-sm text-slate-300 hover:text-cyan-400 transition-colors font-medium"
            >
              Products
            </button>
            <button
              onClick={() => onNavigateSection('ecosystem')}
              className="text-sm text-slate-300 hover:text-cyan-400 transition-colors font-medium flex items-center gap-1"
            >
              Ecosystem
            </button>
            <button
              onClick={() => onNavigateSection('deals')}
              className="text-sm text-slate-300 hover:text-cyan-400 transition-colors font-medium flex items-center gap-1"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
              Deals
            </button>
            <button
              onClick={onOpenSupport}
              className="text-sm text-slate-300 hover:text-cyan-400 transition-colors font-medium"
            >
              Support
            </button>
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2.5 rounded-xl bg-slate-900/80 text-slate-300 hover:text-purple-400 hover:bg-slate-800 border border-slate-800/80 transition-all focus:outline-none"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-purple-600 text-white text-[10px] font-bold flex items-center justify-center border-2 border-slate-950 animate-bounce">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-medium text-sm shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-[1.02] transition-all focus:outline-none active:scale-95"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="hidden sm:inline font-mono">Cart</span>
              <span className="w-5 h-5 rounded-full bg-slate-950 text-cyan-400 text-xs font-bold font-mono flex items-center justify-center border border-cyan-400/40">
                {cartCount}
              </span>
            </button>

            {/* Mobile Hamburger Menu */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-white border border-slate-800"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Search input */}
        <div className="pb-3 md:hidden">
          <div className="relative flex items-center rounded-xl bg-slate-900 border border-slate-800">
            <Search className="w-4 h-4 text-slate-400 ml-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search YUGAM products..."
              className="w-full py-2 pl-2 pr-3 bg-transparent text-sm text-slate-200 placeholder-slate-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-950 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3">
          <button
            onClick={() => {
              onNavigateSection('products');
              setIsMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 px-3 text-slate-200 hover:bg-slate-900 rounded-lg text-sm font-medium"
          >
            All High-Tech Products
          </button>
          <button
            onClick={() => {
              onNavigateSection('ecosystem');
              setIsMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 px-3 text-slate-200 hover:bg-slate-900 rounded-lg text-sm font-medium"
          >
            Yugam High-Tech Ecosystem
          </button>
          <button
            onClick={() => {
              onNavigateSection('deals');
              setIsMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 px-3 text-slate-200 hover:bg-slate-900 rounded-lg text-sm font-medium flex items-center justify-between"
          >
            <span>Exclusive Flash Deals</span>
            <span className="text-xs bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded font-mono">10% OFF</span>
          </button>
          <button
            onClick={() => {
              onOpenSupport();
              setIsMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 px-3 text-slate-200 hover:bg-slate-900 rounded-lg text-sm font-medium"
          >
            24/7 Support & Warranty
          </button>
        </div>
      )}
    </header>
  );
};
