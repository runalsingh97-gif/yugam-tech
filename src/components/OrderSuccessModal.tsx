import React from 'react';
import { CheckCircle2, Package, MapPin, Calendar, FileText, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import { OrderDetails } from '../types';

interface OrderSuccessModalProps {
  orderDetails: OrderDetails | null;
  onClose: () => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({
  orderDetails,
  onClose
}) => {
  if (!orderDetails) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-6 md:p-8 space-y-6 text-center my-8">
        
        {/* Animated Success Badge */}
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 border-2 border-emerald-400/40 flex items-center justify-center mx-auto shadow-2xl shadow-emerald-500/20 animate-bounce">
          <CheckCircle2 className="w-10 h-10 text-emerald-400" />
        </div>

        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold uppercase mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Order Confirmed
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white font-sans">
            Thank You! Your Future Has Been Delivered.
          </h2>
          <p className="text-xs text-slate-400 mt-1 font-mono">
            Order Reference ID: <span className="text-cyan-400 font-bold">{orderDetails.orderId}</span>
          </p>
        </div>

        {/* Order Details Card */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/90 text-left space-y-3 text-xs">
          
          <div className="flex justify-between items-center pb-2 border-b border-slate-800 text-slate-400 font-mono">
            <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-cyan-400" /> Date: {orderDetails.orderDate}</span>
            <span className="flex items-center gap-1.5"><Package className="w-3.5 h-3.5 text-purple-400" /> Est. Delivery: {orderDetails.estimatedDelivery}</span>
          </div>

          {/* Items Purchased */}
          <div className="space-y-2">
            <p className="font-mono text-slate-400 uppercase text-[10px] font-bold">Purchased Items ({orderDetails.items.length})</p>
            {orderDetails.items.map((item) => (
              <div key={item.product.id} className="flex justify-between items-center text-slate-200">
                <span className="truncate pr-2 font-medium">{item.product.name} × {item.quantity}</span>
                <span className="font-mono font-bold shrink-0">₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>

          {/* Shipping Address */}
          <div className="pt-2 border-t border-slate-800 text-slate-300 space-y-0.5">
            <p className="font-mono text-slate-400 uppercase text-[10px] font-bold flex items-center gap-1">
              <MapPin className="w-3 h-3 text-cyan-400" /> Shipping Destination
            </p>
            <p className="font-bold text-white">{orderDetails.shippingAddress.fullName} ({orderDetails.shippingAddress.phone})</p>
            <p className="text-slate-400">{orderDetails.shippingAddress.addressLine}, {orderDetails.shippingAddress.city}, {orderDetails.shippingAddress.state} - {orderDetails.shippingAddress.pincode}</p>
          </div>

          {/* Total */}
          <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-sm font-bold font-mono text-white">
            <span>Total Paid ({orderDetails.paymentMethod.toUpperCase()}):</span>
            <span className="text-cyan-400 text-base">₹{orderDetails.total.toLocaleString('en-IN')}</span>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          <button
            onClick={() => {
              alert(`Tax Invoice for Order ${orderDetails.orderId} generated & sent to registered WhatsApp & Email.`);
            }}
            className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-mono font-bold transition-all flex items-center justify-center gap-2"
          >
            <FileText className="w-4 h-4 text-cyan-400" /> Download GST Tax Invoice (PDF)
          </button>

          <button
            onClick={onClose}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold text-sm font-mono shadow-lg shadow-cyan-500/20 hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
          >
            Continue Shopping <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <p className="text-[10px] text-slate-500 font-mono flex items-center justify-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Covered under 2-Year Yugam Care India Warranty
        </p>

      </div>
    </div>
  );
};
