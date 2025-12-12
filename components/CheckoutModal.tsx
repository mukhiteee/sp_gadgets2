import React, { useState } from 'react';
import { X, CheckCircle, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const { cartTotal, clearCart } = useCart();
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [isLoading, setIsLoading] = useState(false);
  
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setStep('success');
      clearCart();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors z-10"
        >
          <X className="w-4 h-4 text-gray-600" />
        </button>

        {step === 'form' ? (
          <div className="p-8">
            <h2 className="text-2xl font-bold text-darkText mb-2">Checkout</h2>
            <p className="text-gray-500 text-sm mb-6">Complete your order to get your certified tech.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600">Full Name</label>
                  <input required type="text" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" placeholder="John Doe" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600">Phone Number</label>
                  <input required type="tel" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" placeholder="+234..." />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-600">Email Address</label>
                <input required type="email" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" placeholder="john@example.com" />
              </div>

              <div className="space-y-1">
                 <label className="text-xs font-semibold text-gray-600">Delivery Address</label>
                 <textarea required rows={3} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none" placeholder="Street address, City, State..." />
              </div>

              <div className="bg-gray-50 p-4 rounded-xl flex justify-between items-center border border-gray-100 mt-4">
                <span className="font-semibold text-gray-700">Total to Pay</span>
                <span className="text-xl font-extrabold text-primary">₦{cartTotal.toLocaleString()}</span>
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-primary text-white py-3.5 rounded-xl font-bold text-lg hover:bg-primaryDark transition-all mt-4 flex items-center justify-center gap-2"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Confirm Order'}
              </button>
            </form>
          </div>
        ) : (
          <div className="p-12 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-darkText mb-2">Order Received!</h2>
            <p className="text-gray-500 mb-8 max-w-xs">
              Thank you for shopping with SP Gadgets. Our team will contact you shortly to confirm delivery details.
            </p>
            <button 
              onClick={onClose}
              className="px-8 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-colors"
            >
              Back to Shop
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
