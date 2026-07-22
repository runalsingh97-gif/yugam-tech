import React, { useState } from 'react';
import { Cpu, Send, Heart, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenSupport: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection, onOpenSupport }) => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-xs font-sans relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12 relative z-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 p-[1px]">
                <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
                  <Cpu className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
              <span className="font-extrabold text-xl tracking-wider text-white font-mono">YUGAM <span className="text-cyan-400 font-bold">TECH</span></span>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              YUGAM TECH is India's pioneer high-tech hardware brand. Designing next-generation AR glasses, AI earbuds, magnetic keyboards, and ultra laptops for creators and gamers.
            </p>

            <div className="text-[11px] font-mono text-cyan-400 space-y-1">
              <p>📍 Headquarters: Indiranagar 100ft Road, Bengaluru, KA - 560038</p>
              <p>✉️ Contact: support@yugamtech.in | 1800-108-YUGAM</p>
            </div>
          </div>

          {/* Nav Column 1 */}
          <div className="space-y-3">
            <p className="font-mono text-xs font-bold text-white uppercase tracking-wider">High-Tech Products</p>
            <ul className="space-y-2 text-slate-400 font-mono">
              <li><button onClick={() => onNavigateSection('products')} className="hover:text-cyan-400 transition-colors">AR Smart Glasses</button></li>
              <li><button onClick={() => onNavigateSection('products')} className="hover:text-cyan-400 transition-colors">AI ANC Earbuds</button></li>
              <li><button onClick={() => onNavigateSection('products')} className="hover:text-cyan-400 transition-colors">Magnetic Mechanical Keyboards</button></li>
              <li><button onClick={() => onNavigateSection('products')} className="hover:text-cyan-400 transition-colors">Ultralight Gaming Mice</button></li>
              <li><button onClick={() => onNavigateSection('products')} className="hover:text-cyan-400 transition-colors">Dual OLED HyperBooks</button></li>
            </ul>
          </div>

          {/* Nav Column 2 */}
          <div className="space-y-3">
            <p className="font-mono text-xs font-bold text-white uppercase tracking-wider">Customer Care</p>
            <ul className="space-y-2 text-slate-400 font-mono">
              <li><button onClick={onOpenSupport} className="hover:text-cyan-400 transition-colors">2-Year Warranty Portal</button></li>
              <li><button onClick={onOpenSupport} className="hover:text-cyan-400 transition-colors">Doorstep Repair Pickup</button></li>
              <li><button onClick={onOpenSupport} className="hover:text-cyan-400 transition-colors">Service Centers in India</button></li>
              <li><button onClick={onOpenSupport} className="hover:text-cyan-400 transition-colors">Track Your Order</button></li>
              <li><button onClick={onOpenSupport} className="hover:text-cyan-400 transition-colors">GST Invoice Claim</button></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="space-y-3">
            <p className="font-mono text-xs font-bold text-white uppercase tracking-wider">Yugam Insider</p>
            <p className="text-xs text-slate-400">Subscribe for early access to pre-orders & exclusive Indian discount drops.</p>

            <form onSubmit={handleNewsletter} className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono"
                />
                <button
                  type="submit"
                  className="px-3 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 transition-colors shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              {isSubscribed && (
                <p className="text-[11px] text-emerald-400 font-mono flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Subscribed! Check email for ₹500 voucher.
                </p>
              )}
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 font-mono text-[11px]">
          <p>© 2026 YUGAM TECH PVT. LTD. All Rights Reserved. Tagline: Future Delivered.</p>
          <div className="flex items-center gap-1 text-slate-400">
            Designed & Assembled with <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" /> in India 🇮🇳
          </div>
        </div>

      </div>
    </footer>
  );
};
