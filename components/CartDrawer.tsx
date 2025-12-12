import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartDrawerProps {
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onCheckout }) => {
  const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (!isCartOpen) return null;

  const handleWhatsAppInquiry = () => {
    const message = `Hello SP Gadgets, I want to inquire about my cart items:\n\n${cartItems.map(i => `- ${i.name} (x${i.quantity})`).join('\n')}\n\nTotal: ₦${cartTotal.toLocaleString()}`;
    window.open(`https://wa.me/2348001234567?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" 
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-white shadow-xl flex flex-col h-full animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
            <h2 className="text-lg font-bold text-darkText flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-primary" />
              Your Cart
            </h2>
            <button 
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-gray-400">
                <ShoppingBag className="w-16 h-16 opacity-20" />
                <p>Your cart is empty.</p>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="text-primary font-medium hover:underline"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-semibold text-darkText line-clamp-1">{item.name}</h3>
                      <p className="text-xs text-gray-500">{item.category}</p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <p className="font-bold text-accent">₦{item.price.toLocaleString()}</p>
                      <div className="flex items-center gap-2">
                         <button 
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-1 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600"
                         >
                           <Minus className="w-3 h-3" />
                         </button>
                         <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                         <button 
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-1 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600"
                         >
                           <Plus className="w-3 h-3" />
                         </button>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-300 hover:text-red-500 transition-colors self-start"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="border-t border-gray-100 p-6 bg-gray-50 space-y-4">
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-xl font-extrabold text-darkText">₦{cartTotal.toLocaleString()}</span>
              </div>
              
              <button 
                onClick={onCheckout}
                className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-primaryDark transition-all shadow-lg hover:shadow-xl active:scale-[0.98]"
              >
                Secure Checkout
              </button>
              
              <button 
                onClick={handleWhatsAppInquiry}
                className="w-full bg-green-500 text-white py-3 rounded-xl font-bold text-sm hover:bg-green-600 transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Discuss Deal on WhatsApp
              </button>
              
              <p className="text-xs text-center text-gray-400 mt-2">
                Secure nationwide delivery via GIG/DHL.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
