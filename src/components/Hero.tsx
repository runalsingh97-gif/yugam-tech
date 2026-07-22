import React, { useState, useEffect } from 'react';
import { Sparkles, ShieldCheck, Zap, BatteryCharging, ArrowRight, Play, Eye } from 'lucide-react';
import { Product } from '../types';

interface HeroProps {
  flagshipProduct: Product;
  onExploreProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  flagshipProduct,
  onExploreProduct,
  onAddToCart,
  onNavigateSection
}) => {
  // Countdown timer simulation for flash deal
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 18, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="relative overflow-hidden bg-slate-950 py-12 md:py-20 lg:py-24 border-b border-slate-800/60">
      {/* High-tech background glow & mesh grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" /> Flagship Launch
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                In Stock & Shipping Now
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-none font-sans">
              Yugam <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-500">Quantum Earbuds</span>
            </h1>

            {/* Tagline / Subtitle */}
            <p className="text-lg sm:text-xl text-slate-300 font-light max-w-2xl mx-auto lg:mx-0">
              Active AI Noise Cancellation with 0.01ms Neural Audio Sync. Designed and built for India's high-tech enthusiasts.
            </p>

            {/* Key Specs Pills */}
            <div className="grid grid-cols-3 gap-3 pt-2 max-w-md mx-auto lg:mx-0">
              <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800/80 text-center">
                <Zap className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
                <p className="text-xs text-slate-400 font-mono">LATENCY</p>
                <p className="text-sm font-bold text-slate-100 font-mono">0.01ms</p>
              </div>
              <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800/80 text-center">
                <BatteryCharging className="w-5 h-5 text-purple-400 mx-auto mb-1" />
                <p className="text-xs text-slate-400 font-mono">BATTERY</p>
                <p className="text-sm font-bold text-slate-100 font-mono">50 Hours</p>
              </div>
              <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800/80 text-center">
                <ShieldCheck className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                <p className="text-xs text-slate-400 font-mono">ORIGIN</p>
                <p className="text-sm font-bold text-slate-100 font-mono">Made in 🇮🇳</p>
              </div>
            </div>

            {/* Price & Countdown */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <div className="text-left">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-white font-mono">₹{flagshipProduct.price.toLocaleString('en-IN')}</span>
                  <span className="text-lg text-slate-500 line-through font-mono">₹{flagshipProduct.originalPrice.toLocaleString('en-IN')}</span>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">
                    SAVE 30%
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">Includes 18% GST • Free Express Delivery</p>
              </div>

              <div className="hidden sm:flex items-center gap-1.5 bg-slate-900/90 border border-cyan-500/20 px-3 py-2 rounded-xl text-xs font-mono text-cyan-400">
                <span>Offer ends in:</span>
                <span className="bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-500/30 text-white font-bold">{String(timeLeft.hours).padStart(2, '0')}h</span>
                <span>:</span>
                <span className="bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-500/30 text-white font-bold">{String(timeLeft.minutes).padStart(2, '0')}m</span>
                <span>:</span>
                <span className="bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-500/30 text-white font-bold">{String(timeLeft.seconds).padStart(2, '0')}s</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={() => onAddToCart(flagshipProduct)}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-teal-500 to-indigo-600 text-slate-950 font-bold text-base shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                Pre-Order Now <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => onExploreProduct(flagshipProduct)}
                className="w-full sm:w-auto px-6 py-4 rounded-xl bg-slate-900/90 text-slate-200 hover:text-white border border-slate-700 hover:border-cyan-500/50 font-medium text-base transition-all flex items-center justify-center gap-2 group"
              >
                <Eye className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
                Explore Tech Specs
              </button>
            </div>

          </div>

          {/* Right Product Spotlight Visual */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            {/* Glowing Backdrop Circle */}
            <div className="relative w-full max-w-md aspect-square rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 border border-cyan-500/20 p-6 shadow-2xl flex flex-col justify-between overflow-hidden group">
              <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl group-hover:bg-cyan-500/30 transition-all duration-500" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl" />

              {/* Top Tag inside showcase */}
              <div className="flex items-center justify-between z-10">
                <span className="px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 text-xs font-mono font-bold">
                  MODEL YUGAM-Q1
                </span>
                <span className="text-xs text-slate-400 font-mono">HYBRID AI ANC</span>
              </div>

              {/* Product Image Showcase */}
              <div className="relative my-4 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                <img
                  src={flagshipProduct.image}
                  alt={flagshipProduct.name}
                  className="w-64 h-64 object-cover rounded-2xl border border-slate-800 shadow-2xl"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Tech Hotspots */}
                <div className="absolute -top-2 right-4 px-2.5 py-1 rounded-lg bg-slate-950/90 border border-cyan-500/40 text-[11px] font-mono text-cyan-300 shadow-lg animate-bounce">
                  ⚡ 52dB ANC
                </div>
                <div className="absolute -bottom-2 left-4 px-2.5 py-1 rounded-lg bg-slate-950/90 border border-purple-500/40 text-[11px] font-mono text-purple-300 shadow-lg">
                  🎧 Titanium Driver
                </div>
              </div>

              {/* Bottom Card Bar */}
              <div className="z-10 bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 font-mono">CUSTOMER RATING</p>
                  <p className="text-sm font-bold text-white flex items-center gap-1">
                    ★ 4.9 <span className="text-slate-400 text-xs font-normal">(1,280 Verified Reviews)</span>
                  </p>
                </div>
                <button
                  onClick={() => onExploreProduct(flagshipProduct)}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 text-xs font-mono font-bold transition-colors"
                >
                  Quick View
                </button>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
