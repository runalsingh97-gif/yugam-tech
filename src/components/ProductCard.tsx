import React from 'react';
import { ShoppingBag, Eye, Heart, Star, Sparkles, Check } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isInWishlist: boolean;
  isInCart: boolean;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isInWishlist,
  isInCart,
  onAddToCart,
  onToggleWishlist,
  onQuickView
}) => {
  const discountPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div className="group relative rounded-2xl glass-card glass-card-hover flex flex-col justify-between overflow-hidden">
      
      {/* Top Image Section */}
      <div className="relative aspect-square overflow-hidden bg-slate-950/60 p-4 flex items-center justify-center">
        
        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 items-start">
          {product.tags.map((tag, idx) => (
            <span
              key={idx}
              className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold tracking-wider uppercase border shadow-md ${
                tag === 'Best Seller'
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  : tag === 'Trending' || tag === 'Flagship'
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                  : 'bg-purple-500/20 text-purple-300 border-purple-500/40'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Discount Badge */}
        {discountPercent > 0 && (
          <div className="absolute top-3 right-3 z-10 bg-rose-500 text-white text-[11px] font-mono font-bold px-2 py-0.5 rounded-md shadow-lg">
            -{discountPercent}%
          </div>
        )}

        {/* Wishlist Toggle Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute bottom-3 right-3 z-20 p-2.5 rounded-xl border backdrop-blur-md transition-all ${
            isInWishlist
              ? 'bg-purple-600 text-white border-purple-500 shadow-lg shadow-purple-500/30 scale-110'
              : 'bg-slate-900/80 text-slate-400 border-slate-700/80 hover:text-purple-400 hover:border-purple-500/50'
          }`}
          title={isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-4 h-4 ${isInWishlist ? 'fill-current' : ''}`} />
        </button>

        {/* Quick View Button on Hover */}
        <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10 p-4">
          <button
            onClick={() => onQuickView(product)}
            className="px-4 py-2.5 rounded-xl bg-slate-900 text-cyan-300 border border-cyan-500/40 font-mono text-xs font-bold shadow-xl hover:bg-cyan-500 hover:text-slate-950 transition-all flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 duration-300"
          >
            <Eye className="w-4 h-4" /> Quick Specs
          </button>
        </div>

        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Content Section */}
      <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
        
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-1.5">
            <span>{product.category}</span>
            <span className="flex items-center gap-1 text-amber-400 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              {product.rating} <span className="text-slate-500 font-normal">({product.reviewCount})</span>
            </span>
          </div>

          {/* Product Title */}
          <h3 
            onClick={() => onQuickView(product)}
            className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors cursor-pointer line-clamp-1 font-sans"
          >
            {product.name}
          </h3>

          {/* Tagline */}
          <p className="text-xs text-slate-400 line-clamp-2 mt-1 leading-relaxed">
            {product.tagline}
          </p>
        </div>

        {/* Price & Action */}
        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
          
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-black text-white font-mono">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-slate-500 line-through font-mono">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            </div>
            <p className="text-[10px] text-emerald-400 font-mono">
              In Stock ({product.stockLeft} units)
            </p>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={() => onAddToCart(product)}
            className={`px-3.5 py-2.5 rounded-xl font-bold text-xs font-mono transition-all flex items-center gap-1.5 shrink-0 ${
              isInCart
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                : 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white hover:shadow-lg hover:shadow-cyan-500/25 active:scale-95'
            }`}
          >
            {isInCart ? (
              <>
                <Check className="w-3.5 h-3.5" /> Added
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" /> Add to Cart
              </>
            )}
          </button>

        </div>

      </div>

    </div>
  );
};
