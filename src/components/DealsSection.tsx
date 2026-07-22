import React from 'react';
import { Sparkles, Zap, Timer, Flame, ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface DealsSectionProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const DealsSection: React.FC<DealsSectionProps> = ({
  products,
  onAddToCart,
  onQuickView
}) => {
  // Select top 3 deal products
  const dealProducts = products.filter(p => p.originalPrice > p.price).slice(0, 3);

  return (
    <section id="deals" className="py-16 bg-slate-950 border-b border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Title */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-cyan-950 via-slate-900 to-purple-950 border border-cyan-500/30 mb-12 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-2 text-center md:text-left z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 text-xs font-mono font-bold uppercase">
              <Flame className="w-3.5 h-3.5 animate-bounce" /> Yugam Cyber Flash Sale
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-sans">
              Limited-Stock High-Tech Deals
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm">
              Use promo code <span className="text-cyan-400 font-mono font-bold">YUGAM10</span> at checkout for an extra 10% instant discount!
            </p>
          </div>

          <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-2xl flex items-center gap-3 z-10">
            <Timer className="w-6 h-6 text-cyan-400 animate-pulse" />
            <div className="text-left font-mono">
              <p className="text-[10px] text-slate-400 uppercase">Prices Reset In</p>
              <p className="text-sm font-bold text-white">04h : 18m : 45s</p>
            </div>
          </div>
        </div>

        {/* Product Cards for Deals */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dealProducts.map((product) => {
            const savings = product.originalPrice - product.price;
            const stockPct = Math.round(((product.stockLeft || 10) / 30) * 100);

            return (
              <div key={product.id} className="p-6 rounded-3xl glass-card border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between space-y-4 group">
                
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-slate-800">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                  <span className="absolute top-3 right-3 bg-rose-500 text-white text-xs font-mono font-bold px-2.5 py-1 rounded-lg">
                    Save ₹{savings.toLocaleString('en-IN')}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-white font-sans line-clamp-1">{product.name}</h3>
                  <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{product.tagline}</p>

                  {/* Stock Bar */}
                  <div className="mt-4 space-y-1">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-slate-400">Available Stock:</span>
                      <span className="text-amber-400 font-bold">{product.stockLeft} units left</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-500 to-rose-500 rounded-full" style={{ width: `${stockPct}%` }} />
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-2xl font-black text-white font-mono">₹{product.price.toLocaleString('en-IN')}</span>
                    <span className="text-xs text-slate-500 line-through font-mono">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    onClick={() => onQuickView(product)}
                    className="py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-mono font-bold transition-all"
                  >
                    View Specs
                  </button>
                  <button
                    onClick={() => onAddToCart(product)}
                    className="py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold text-xs font-mono shadow-md hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    Claim Deal
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
