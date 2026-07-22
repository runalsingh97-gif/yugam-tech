import React from 'react';
import { Truck, ShieldCheck, RefreshCw, Flag, Sparkles, Cpu } from 'lucide-react';

export const TrustBadges: React.FC = () => {
  return (
    <section className="py-12 bg-slate-950 border-y border-slate-800/80 relative overflow-hidden">
      <div className="absolute inset-0 bg-cyber-dots opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <span className="text-xs font-mono font-bold text-cyan-400 tracking-wider uppercase bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
            THE YUGAM ASSURANCE
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-sans">
            Engineered for High Performance in India
          </h2>
        </div>

        {/* 4 Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Badge 1 */}
          <div className="p-6 rounded-2xl glass-card border border-slate-800 hover:border-cyan-500/40 transition-all text-left space-y-3 group">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-sans">Free Express Delivery</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                2-3 Business Days pan-India delivery with real-time SMS & WhatsApp GPS tracking.
              </p>
            </div>
          </div>

          {/* Badge 2 */}
          <div className="p-6 rounded-2xl glass-card border border-slate-800 hover:border-purple-500/40 transition-all text-left space-y-3 group">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-sans">2-Year Yugam Care Warranty</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Comprehensive hardware protection & doorstep pickup service across 250+ Indian cities.
              </p>
            </div>
          </div>

          {/* Badge 3 */}
          <div className="p-6 rounded-2xl glass-card border border-slate-800 hover:border-emerald-500/40 transition-all text-left space-y-3 group">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-sans">Easy 7-Day Replacement</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                No-questions-asked instant doorstep return and exchange policy for complete peace of mind.
              </p>
            </div>
          </div>

          {/* Badge 4 */}
          <div className="p-6 rounded-2xl glass-card border border-slate-800 hover:border-amber-500/40 transition-all text-left space-y-3 group">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
              <Flag className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-sans">Made for India 🇮🇳</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Custom firmware optimized for Indian climatic heat, dust resistance, and bilingual voice AI.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
