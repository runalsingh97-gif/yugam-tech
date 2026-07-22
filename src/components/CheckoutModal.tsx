import React, { useState } from 'react';
import { X, CreditCard, QrCode, Building2, Truck, ShieldCheck, CheckCircle2, Lock, Smartphone } from 'lucide-react';
import { CartItem, OrderDetails } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  discountAmount: number;
  onOrderSuccess: (orderDetails: OrderDetails) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  discountAmount,
  onOrderSuccess
}) => {
  if (!isOpen) return null;

  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking' | 'cod'>('upi');
  
  // Form State
  const [fullName, setFullName] = useState('Rahul Verma');
  const [phone, setPhone] = useState('9876543210');
  const [addressLine, setAddressLine] = useState('Flat 402, Cyber Towers, HSR Layout Sector 1');
  const [city, setCity] = useState('Bengaluru');
  const [state, setState] = useState('Karnataka');
  const [pincode, setPincode] = useState('560102');
  const [upiId, setUpiId] = useState('rahul@okicici');

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const gstAmount = Math.round(subtotal * 0.18);
  const shipping = subtotal > 1999 ? 0 : 150;
  const total = Math.max(0, subtotal + gstAmount + shipping - discountAmount);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();

    const orderId = 'YUGAM-' + Math.floor(100000 + Math.random() * 900000);
    const today = new Date();
    const deliveryDate = new Date();
    deliveryDate.setDate(today.getDate() + 2);

    const orderDetails: OrderDetails = {
      orderId,
      items: cartItems,
      subtotal,
      gstAmount,
      discount: discountAmount,
      total,
      shippingAddress: {
        fullName,
        phone,
        addressLine,
        city,
        state,
        pincode
      },
      paymentMethod,
      upiId: paymentMethod === 'upi' ? upiId : undefined,
      orderDate: today.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      estimatedDelivery: deliveryDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    };

    onOrderSuccess(orderDetails);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60 sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-cyan-400" />
            <h2 className="text-lg font-bold text-white font-sans">Express Checkout (India)</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmitOrder} className="p-6 overflow-y-auto space-y-6 flex-1">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left Column: Shipping Address */}
            <div className="space-y-4">
              <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                <Truck className="w-4 h-4" /> 1. Shipping Address
              </h3>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-sans"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Mobile Number (+91)</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Flat, House No., Building, Street</label>
                  <input
                    type="text"
                    required
                    value={addressLine}
                    onChange={(e) => setAddressLine(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-sans"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1">City</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1">Pincode</label>
                    <input
                      type="text"
                      required
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">State</label>
                  <input
                    type="text"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-sans"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Payment Methods */}
            <div className="space-y-4">
              <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                <CreditCard className="w-4 h-4" /> 2. Payment Method
              </h3>

              <div className="space-y-2">
                {/* UPI Option */}
                <label className={`block p-3 rounded-2xl border cursor-pointer transition-all ${
                  paymentMethod === 'upi' ? 'bg-cyan-500/10 border-cyan-400 ring-1 ring-cyan-400' : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'upi'}
                      onChange={() => setPaymentMethod('upi')}
                      className="accent-cyan-400"
                    />
                    <Smartphone className="w-4 h-4 text-cyan-400" />
                    <div className="flex-1">
                      <p className="text-xs font-bold text-white font-mono">UPI Instant (GPay / PhonePe / Paytm / BHIM)</p>
                      <p className="text-[10px] text-slate-400">Zero Gateway Charges • Instant Refund</p>
                    </div>
                  </div>

                  {paymentMethod === 'upi' && (
                    <div className="mt-3 pt-3 border-t border-slate-800 space-y-2">
                      <input
                        type="text"
                        placeholder="Enter Virtual Payment Address (e.g. name@upi)"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                      />
                      <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-[11px] text-slate-300">
                        <span className="flex items-center gap-1.5"><QrCode className="w-4 h-4 text-cyan-400" /> Scan QR via GPay / PhonePe</span>
                        <span className="text-[10px] text-emerald-400 font-mono font-bold">Auto-Verified</span>
                      </div>
                    </div>
                  )}
                </label>

                {/* Card Option */}
                <label className={`block p-3 rounded-2xl border cursor-pointer transition-all ${
                  paymentMethod === 'card' ? 'bg-cyan-500/10 border-cyan-400 ring-1 ring-cyan-400' : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="accent-cyan-400"
                    />
                    <CreditCard className="w-4 h-4 text-purple-400" />
                    <div>
                      <p className="text-xs font-bold text-white font-mono">Credit / Debit Card (RuPay, Visa, Mastercard)</p>
                      <p className="text-[10px] text-slate-400">Supported by all Indian Banks</p>
                    </div>
                  </div>
                </label>

                {/* NetBanking */}
                <label className={`block p-3 rounded-2xl border cursor-pointer transition-all ${
                  paymentMethod === 'netbanking' ? 'bg-cyan-500/10 border-cyan-400 ring-1 ring-cyan-400' : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'netbanking'}
                      onChange={() => setPaymentMethod('netbanking')}
                      className="accent-cyan-400"
                    />
                    <Building2 className="w-4 h-4 text-amber-400" />
                    <div>
                      <p className="text-xs font-bold text-white font-mono">NetBanking (HDFC, ICICI, SBI, Axis)</p>
                      <p className="text-[10px] text-slate-400">Direct Bank Portal Redirect</p>
                    </div>
                  </div>
                </label>

                {/* COD */}
                <label className={`block p-3 rounded-2xl border cursor-pointer transition-all ${
                  paymentMethod === 'cod' ? 'bg-cyan-500/10 border-cyan-400 ring-1 ring-cyan-400' : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="accent-cyan-400"
                    />
                    <Truck className="w-4 h-4 text-emerald-400" />
                    <div>
                      <p className="text-xs font-bold text-white font-mono">Cash on Delivery (COD)</p>
                      <p className="text-[10px] text-slate-400">Pay cash/UPI at door upon delivery</p>
                    </div>
                  </div>
                </label>
              </div>

            </div>

          </div>

          {/* Order Summary & Submit */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex justify-between text-xs text-slate-300 font-mono">
              <span>Order Subtotal:</span>
              <span>₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-xs text-slate-300 font-mono">
              <span>GST (18% Included):</span>
              <span>₹{gstAmount.toLocaleString('en-IN')}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-xs text-emerald-400 font-mono">
                <span>Promotional Discount:</span>
                <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-slate-800 font-mono">
              <span>Total Payable Amount:</span>
              <span className="text-cyan-400 text-lg">₹{total.toLocaleString('en-IN')}</span>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-teal-500 to-indigo-600 text-slate-950 font-extrabold text-base font-mono shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5" /> Confirm & Place Order (₹{total.toLocaleString('en-IN')})
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
