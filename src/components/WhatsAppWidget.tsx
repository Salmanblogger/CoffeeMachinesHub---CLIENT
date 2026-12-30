
import React, { useState } from 'react';
import { MessageCircle, Send, X, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const WhatsAppWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const { siteContent } = useStore();

  // Dynamic Phone Number
  let rawPhone = siteContent.contact.phone.replace(/[^0-9]/g, '') || '923104811011';
  if (rawPhone.startsWith('0')) {
    rawPhone = '92' + rawPhone.substring(1);
  } else if (!rawPhone.startsWith('92') && rawPhone.length === 10) {
    rawPhone = '92' + rawPhone;
  }
  
  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${rawPhone}?text=${encodedMessage}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
    setMessage('');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-[max(5.5rem,calc(env(safe-area-inset-bottom)+4.5rem))] md:bottom-6 right-4 md:right-6 z-[90] flex flex-col items-end pointer-events-none">
      
      {/* Chat Window */}
      <div 
        className={`bg-white rounded-2xl shadow-2xl w-80 mb-4 overflow-hidden border border-gray-100 transition-all duration-300 origin-bottom-right ${
          isOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="bg-nomad-black p-4 flex justify-between items-center text-white">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                 <Phone size={20} fill="white" />
             </div>
             <div>
                 <h4 className="font-bold text-sm">Coffee Machines Hub</h4>
                 <p className="text-[10px] text-gray-300 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                    Open daily 11:00 AM – 11:00 PM
                 </p>
             </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors" aria-label="Close WhatsApp chat">
              <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 bg-nomad-paper h-64 overflow-y-auto flex flex-col gap-3">
           {/* System Message */}
           <div className="self-start bg-white p-3 rounded-2xl rounded-tl-none shadow-sm max-w-[85%]">
              <p className="text-sm text-gray-700">Hi, how can we help with a commercial coffee machine, grinder or service request?</p>
           </div>
        </div>

        {/* Footer / Input */}
        <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-100 flex items-center gap-2">
            <label htmlFor="whatsapp-widget-message" className="sr-only">WhatsApp message</label>
            <input 
              id="whatsapp-widget-message"
              type="text" 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..." 
              className="flex-grow bg-gray-50 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-green-500 transition-all"
            />
            <button 
                type="submit" 
                aria-label="Send WhatsApp message"
                className={`p-2 rounded-full transition-all ${message.trim() ? 'bg-green-500 text-white shadow-md transform hover:scale-105' : 'bg-gray-100 text-gray-400'}`}
            >
                <Send size={18} />
            </button>
        </form>
      </div>

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 pointer-events-auto ${isOpen ? 'bg-nomad-black rotate-90' : 'bg-green-500 rotate-0'}`}
        aria-label={isOpen ? 'Close WhatsApp chat' : 'Open WhatsApp chat'}
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={24} className="text-white" /> : <MessageCircle size={28} className="text-white" />}
      </button>
    </div>
  );
};

export default WhatsAppWidget;
