import React from 'react';
import { Cpu, Wifi, Smartphone, Laptop, Headphones, Glasses, Layers, Sparkles, Check } from 'lucide-react';

export const Ecosystem: React.FC = () => {
  return (
    <section id="ecosystem" className="py-16 md:py-24 bg-slate-950 relative overflow-hidden border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono font-bold uppercase">
            <Cpu className="w-3.5 h-3.5" /> YUGAM OS & NEURAL SYNC
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-sans">
            One Unified High-Tech <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Ecosystem</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            All Yugam devices communicate seamlessly over our proprietary 0.01ms ultra-low latency Yugam Neural Link. Switch audio, display HUD, and keyboard macros automatically as you move.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Item 1 */}
          <div className="p-8 rounded-3xl glass-card border border-slate-800 hover:border-cyan-500/40 transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
              <Headphones className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white font-sans">Adaptive Neural Audio</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Quantum Earbuds dynamically detect when you speak, pausing active noise cancellation and transferring microphone beamforming directly to your call.
            </p>
            <ul className="space-y-2 pt-2 text-xs text-slate-300 font-mono">
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-400" /> Multi-point Instant Device Handover</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-400" /> Auto EQ tuning tailored to your ear canal</li>
            </ul>
          </div>

          {/* Item 2 */}
          <div className="p-8 rounded-3xl glass-card border border-slate-800 hover:border-purple-500/40 transition-all space-y-4 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl" />
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
              <Glasses className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white font-sans">AR Spatial Projection</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Pair your Yugam Vision Air Smart Glasses with HyperBook Ultra to unlock floating 201-inch triple monitor virtual workspaces anywhere in India.
            </p>
            <ul className="space-y-2 pt-2 text-xs text-slate-300 font-mono">
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-purple-400" /> 6-DOF Spatial Anchor Tracking</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-purple-400" /> Electrochromic Dimming for bright ambient sunlight</li>
            </ul>
          </div>

          {/* Item 3 */}
          <div className="p-8 rounded-3xl glass-card border border-slate-800 hover:border-teal-500/40 transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 group-hover:scale-110 transition-transform">
              <Laptop className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white font-sans">On-Device Indian AI Engine</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Local neural model execution ensures 100% privacy with zero data sent to external cloud servers. Live translation across 12 Indian languages.
            </p>
            <ul className="space-y-2 pt-2 text-xs text-slate-300 font-mono">
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-teal-400" /> 45 TOPS Onboard NPU Processing</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-teal-400" /> Zero Internet required for AI transcription</li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
};
