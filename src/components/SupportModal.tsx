import React, { useState } from 'react';
import { X, PhoneCall, MessageSquare, MapPin, ShieldCheck, ChevronDown, ChevronUp, Search, Send, Bot } from 'lucide-react';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SupportModal: React.FC<SupportModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { sender: 'bot', text: 'Namaste! Welcome to Yugam Care AI Support. How can I assist you with your Yugam device or warranty today?' }
  ]);

  const SERVICE_CENTERS = [
    { city: 'Bengaluru', address: 'Yugam Experience Hub, Indiranagar 100ft Rd', phone: '+91 80 4910 2000' },
    { city: 'Mumbai', address: 'Yugam Tech Lab, BKC G Block', phone: '+91 22 6820 4000' },
    { city: 'Delhi NCR', address: 'Yugam Flagship, Cyber Hub Phase 2 Gurgaon', phone: '+91 124 4900 100' },
    { city: 'Hyderabad', address: 'Yugam Care Hub, HITEC City Madhapur', phone: '+91 40 4800 3000' },
    { city: 'Chennai', address: 'Yugam Store, Anna Nagar 2nd Avenue', phone: '+91 44 4700 8000' },
    { city: 'Pune', address: 'Yugam Service Desk, Phoenix Marketcity Viman Nagar', phone: '+91 20 6700 5000' },
  ];

  const FAQS = [
    {
      q: 'How does the 2-Year Yugam Care Warranty work?',
      a: 'All YUGAM TECH products come with an automatic 2-year manufacturer warranty. If you experience any defect, simply register a request online for doorstep pickup across 250+ cities in India.'
    },
    {
      q: 'What is the estimated delivery timeframe for pan-India orders?',
      a: 'Express delivery takes 2 to 3 business days for metro cities (Bengaluru, Mumbai, Delhi, Hyderabad, Chennai, Kolkata, Pune) and 3 to 4 days for tier-2 & tier-3 locations.'
    },
    {
      q: 'Are YUGAM products compatible with iOS, Android, and Windows?',
      a: 'Yes! All Yugam hardware operates on open protocols with dedicated Yugam Sync software available for iOS, Android, macOS, and Windows.'
    },
    {
      q: 'What payment options are available at checkout?',
      a: 'We support all major Indian payment channels: UPI (GPay, PhonePe, Paytm, BHIM), Credit/Debit Cards (Visa, Mastercard, RuPay), NetBanking, and Cash on Delivery (COD).'
    }
  ];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const userText = chatMessage;
    setChatHistory(prev => [...prev, { sender: 'user', text: userText }]);
    setChatMessage('');

    setTimeout(() => {
      let botReply = 'Thank you for reaching out! A Yugam Tech Support specialist has received your message and will update you via SMS & Email shortly.';
      if (userText.toLowerCase().includes('warranty') || userText.toLowerCase().includes('repair')) {
        botReply = 'Your 2-Year Yugam Care Warranty covers full hardware replacements. You can also visit our Indiranagar experience center or book free doorstep pickup.';
      } else if (userText.toLowerCase().includes('delivery') || userText.toLowerCase().includes('track')) {
        botReply = 'Orders are dispatched within 6 hours. You will receive real-time SMS tracking updates right after order placement!';
      }

      setChatHistory(prev => [...prev, { sender: 'bot', text: botReply }]);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60 sticky top-0 z-20">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white font-sans">Yugam Care & Support Hub</h2>
              <p className="text-xs text-slate-400 font-mono">24/7 Doorstep Warranty & Assistance Across India</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-8 flex-1">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Left Column: Live AI Support Chat */}
            <div className="space-y-4 flex flex-col h-full">
              <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                <Bot className="w-4 h-4" /> Live AI Assistant Chat
              </h3>

              <div className="bg-slate-950 rounded-2xl border border-slate-800 p-4 flex-1 flex flex-col justify-between min-h-[300px]">
                {/* Chat History */}
                <div className="space-y-3 overflow-y-auto max-h-[260px] pr-2">
                  {chatHistory.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`p-3 rounded-2xl text-xs max-w-[85%] leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-cyan-500 text-slate-950 font-medium font-sans rounded-br-none'
                          : 'bg-slate-900 border border-slate-800 text-slate-200 font-sans rounded-bl-none'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Chat Input */}
                <form onSubmit={handleSendMessage} className="mt-3 flex gap-2">
                  <input
                    type="text"
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    placeholder="Type your question or warranty query..."
                    className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                  <button
                    type="submit"
                    className="p-2 rounded-xl bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400 flex items-center justify-between font-mono">
                <span className="flex items-center gap-1.5"><PhoneCall className="w-4 h-4 text-emerald-400" /> Toll Free Support:</span>
                <span className="text-white font-bold">1800-108-YUGAM</span>
              </div>
            </div>

            {/* Right Column: FAQ Accordion */}
            <div className="space-y-4">
              <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                <MessageSquare className="w-4 h-4" /> Frequently Asked Questions
              </h3>

              <div className="space-y-2">
                {FAQS.map((faq, idx) => (
                  <div key={idx} className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden">
                    <button
                      onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                      className="w-full p-4 text-left text-xs font-bold text-white font-sans flex items-center justify-between gap-2 hover:bg-slate-900 transition-colors"
                    >
                      <span>{faq.q}</span>
                      {activeFaq === idx ? <ChevronUp className="w-4 h-4 text-cyan-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />}
                    </button>
                    {activeFaq === idx && (
                      <div className="p-4 pt-0 text-xs text-slate-400 leading-relaxed border-t border-slate-800/60 bg-slate-950/80">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Service Centers Grid across Indian Cities */}
          <div className="border-t border-slate-800 pt-6 space-y-4">
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
              <MapPin className="w-4 h-4" /> Experience Centers & Repair Hubs in India
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {SERVICE_CENTERS.map((sc, i) => (
                <div key={i} className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800/80 text-xs space-y-1">
                  <p className="font-bold text-white font-mono flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-cyan-400" /> {sc.city}
                  </p>
                  <p className="text-slate-400 text-[11px] leading-tight">{sc.address}</p>
                  <p className="text-cyan-400 font-mono text-[11px] pt-1">{sc.phone}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
