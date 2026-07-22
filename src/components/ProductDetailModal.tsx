import React, { useState } from 'react';
import { X, Star, ShoppingBag, Heart, ShieldCheck, Truck, RefreshCw, Zap, CheckCircle2, Share2, MapPin } from 'lucide-react';
import { Product } from '../types';
import { SAMPLE_REVIEWS } from '../data/products';

interface ProductDetailModalProps {
  product: Product | null;
  isInWishlist: boolean;
  isInCart: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onToggleWishlist: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isInWishlist,
  isInCart,
  onClose,
  onAddToCart,
  onToggleWishlist,
  onBuyNow
}) => {
  if (!product) return null;

  const [selectedImage, setSelectedImage] = useState(product.image);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'features' | 'reviews'>('specs');
  const [pincode, setPincode] = useState('560001'); // Default Bengaluru PIN
  const [pincodeStatus, setPincodeStatus] = useState<string | null>('Express Delivery Available in 2 Days to Bengaluru');

  const discountPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (pincode.length === 6) {
      setPincodeStatus(`Verified: Express Delivery Available in 2-3 Days for PIN ${pincode}`);
    } else {
      setPincodeStatus('Please enter a valid 6-digit Indian PIN code');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/80 bg-slate-950/60 sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-xs font-mono font-bold">
              {product.category}
            </span>
            <span className="text-xs text-slate-400 font-mono">SKU: YG-{product.id.toUpperCase()}</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-8 flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Left Image Gallery */}
            <div className="space-y-4">
              <div className="aspect-square bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden relative p-4 flex items-center justify-center">
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="w-full h-full object-cover rounded-xl"
                  referrerPolicy="no-referrer"
                />
                {discountPercent > 0 && (
                  <span className="absolute top-4 right-4 bg-rose-500 text-white text-xs font-mono font-bold px-2.5 py-1 rounded-lg">
                    {discountPercent}% OFF
                  </span>
                )}
              </div>

              {/* Thumbnails */}
              {product.gallery && product.gallery.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto pb-2">
                  {product.gallery.map((imgUrl, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(imgUrl)}
                      className={`w-16 h-16 rounded-xl border-2 overflow-hidden shrink-0 transition-all ${
                        selectedImage === imgUrl ? 'border-cyan-400 ring-2 ring-cyan-500/20' : 'border-slate-800 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Indian Delivery Pincode Checker */}
              <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
                <p className="text-xs font-bold text-slate-300 font-mono flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" /> Check Indian Delivery Pincode
                </p>
                <form onSubmit={handleCheckPincode} className="flex gap-2">
                  <input
                    type="text"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="Enter 6-digit Pincode"
                    className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white placeholder-slate-500 font-mono focus:outline-none focus:border-cyan-500"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-400 text-xs font-mono font-bold border border-slate-700"
                  >
                    Check
                  </button>
                </form>
                {pincodeStatus && (
                  <p className="text-[11px] text-emerald-400 font-mono flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 shrink-0" /> {pincodeStatus}
                  </p>
                )}
              </div>
            </div>

            {/* Right Details Column */}
            <div className="space-y-6">
              
              <div>
                <h2 className="text-2xl font-black text-white font-sans">{product.name}</h2>
                <p className="text-sm text-cyan-400 font-medium mt-1">{product.tagline}</p>
                
                {/* Rating & Stock */}
                <div className="flex items-center gap-4 mt-3 text-xs font-mono">
                  <span className="flex items-center gap-1 text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                    <Star className="w-3.5 h-3.5 fill-amber-400" /> {product.rating} ({product.reviewCount} Reviews)
                  </span>
                  <span className="text-emerald-400 font-medium">
                    In Stock ({product.stockLeft} left)
                  </span>
                </div>
              </div>

              {/* Price Box */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/90 space-y-1">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-black text-white font-mono">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-base text-slate-500 line-through font-mono">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="text-xs text-slate-400">Price inclusive of 18% GST • EMI options starting at ₹599/mo</p>
              </div>

              {/* Quantity & CTA Buttons */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-400">Select Quantity:</span>
                  <div className="flex items-center gap-3 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="text-slate-400 hover:text-white font-mono font-bold text-base px-2"
                    >
                      -
                    </button>
                    <span className="text-sm font-bold text-white font-mono">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(10, quantity + 1))}
                      className="text-slate-400 hover:text-white font-mono font-bold text-base px-2"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={() => {
                      onAddToCart(product, quantity);
                    }}
                    className="py-3.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-sm font-mono transition-all flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4 text-cyan-400" /> Add to Cart
                  </button>
                  
                  <button
                    onClick={() => {
                      onAddToCart(product, quantity);
                      onBuyNow(product);
                    }}
                    className="py-3.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold text-sm font-mono shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    Buy Now
                  </button>
                </div>

                <button
                  onClick={() => onToggleWishlist(product)}
                  className={`w-full py-2.5 rounded-xl border font-mono text-xs font-medium transition-colors flex items-center justify-center gap-2 ${
                    isInWishlist
                      ? 'bg-purple-600/20 text-purple-300 border-purple-500/40'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isInWishlist ? 'fill-current text-purple-400' : ''}`} />
                  {isInWishlist ? 'Saved in Wishlist' : 'Add to Wishlist'}
                </button>
              </div>

              {/* Guarantees */}
              <div className="grid grid-cols-3 gap-2 pt-2 text-[11px] text-slate-400 font-mono text-center">
                <div className="p-2 rounded-xl bg-slate-950 border border-slate-800/60">
                  <Truck className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
                  Free India Shipping
                </div>
                <div className="p-2 rounded-xl bg-slate-950 border border-slate-800/60">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                  2-Yr Yugam Care
                </div>
                <div className="p-2 rounded-xl bg-slate-950 border border-slate-800/60">
                  <RefreshCw className="w-4 h-4 text-purple-400 mx-auto mb-1" />
                  7-Day Replace
                </div>
              </div>

            </div>

          </div>

          {/* Bottom Tabs: Specs / Features / Reviews */}
          <div className="border-t border-slate-800/80 pt-6">
            
            {/* Tab Headers */}
            <div className="flex gap-4 border-b border-slate-800 pb-2 font-mono text-sm">
              <button
                onClick={() => setActiveTab('specs')}
                className={`pb-2 border-b-2 font-bold transition-colors ${
                  activeTab === 'specs' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                Technical Specifications
              </button>
              <button
                onClick={() => setActiveTab('features')}
                className={`pb-2 border-b-2 font-bold transition-colors ${
                  activeTab === 'features' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                Key Features
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`pb-2 border-b-2 font-bold transition-colors ${
                  activeTab === 'reviews' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                Customer Reviews
              </button>
            </div>

            {/* Tab Body */}
            <div className="pt-4">
              
              {activeTab === 'specs' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center text-xs">
                      <span className="text-slate-400 font-mono">{key}</span>
                      <span className="font-bold text-slate-200 font-mono text-right">{value}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'features' && (
                <ul className="space-y-2 text-sm text-slate-300">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800">
                      <Zap className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-3">
                  {SAMPLE_REVIEWS.map((rev) => (
                    <div key={rev.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-bold text-white font-sans">{rev.userName}</p>
                          <p className="text-[11px] text-slate-500 font-mono">{rev.location} • {rev.date}</p>
                        </div>
                        <div className="flex text-amber-400">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-current" />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-slate-300">{rev.comment}</p>
                      {rev.verifiedPurchase && (
                        <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-mono">
                          <CheckCircle2 className="w-3 h-3" /> Verified Indian Buyer
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
