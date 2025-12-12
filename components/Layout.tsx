import React, { useState } from 'react';
import { ShoppingCart, Search, Menu, X, Facebook, Twitter, Instagram, MapPin, Mail, Phone } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface HeaderProps {
  onSearch: (query: string) => void;
  searchValue: string;
}

export const Header: React.FC<HeaderProps> = ({ onSearch, searchValue }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { setIsCartOpen, cartCount } = useCart();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSearch(e.target.value);
    if (e.target.value) {
      // Simple scroll to products logic
      const productsSection = document.getElementById('products');
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => window.location.href = '#'}>
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-darkText tracking-tight leading-none">SP GADGETS</h1>
              <span className="text-xs text-primary font-medium tracking-wide">SHINKOMANIA PLUG</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="relative group">
              <input 
                type="text" 
                placeholder="Search laptops..." 
                value={searchValue}
                onChange={handleSearchChange}
                className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary w-64 transition-all"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            </div>
            
            <nav className="flex space-x-6 text-sm font-medium text-darkText">
              <a href="#home" className="hover:text-primary transition-colors">Home</a>
              <a href="#products" className="hover:text-primary transition-colors">Shop</a>
              <a href="#features" className="hover:text-primary transition-colors">Why Us</a>
            </nav>

            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-gray-600 hover:text-primary transition-colors"
              >
                <ShoppingCart className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-accent rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
              <button className="bg-primary hover:bg-primaryDark text-white px-6 py-2.5 rounded-lg font-semibold text-sm transition-all shadow-md hover:shadow-lg">
                Shop Now
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-gray-600 hover:text-primary transition-colors"
              >
                <ShoppingCart className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-accent rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-gray-600 hover:text-primary focus:outline-none"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-4 pt-4 pb-6 space-y-4">
             <div className="relative">
              <input 
                type="text" 
                placeholder="Search laptops..." 
                value={searchValue}
                onChange={handleSearchChange}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            </div>
            <a href="#home" className="block text-base font-medium text-gray-700 hover:text-primary" onClick={() => setIsMenuOpen(false)}>Home</a>
            <a href="#products" className="block text-base font-medium text-gray-700 hover:text-primary" onClick={() => setIsMenuOpen(false)}>Shop Inventory</a>
            <a href="#features" className="block text-base font-medium text-gray-700 hover:text-primary" onClick={() => setIsMenuOpen(false)}>Why Buy From Us</a>
            <button className="w-full bg-primary text-white py-3 rounded-lg font-bold shadow-sm">
              Explore Deals
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1e293b] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
               <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                 <span className="text-white font-bold text-xl">S</span>
               </div>
               <h3 className="text-xl font-bold">SP Gadgets</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted plug for certified high-quality laptops and gadgets in Nigeria. 
              Quality you can trust, delivery you can rely on.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6 text-accent">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Shop Inventory</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Warranty Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Return Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6 text-accent">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Shop B4, Ahmadu Bello Way,<br/>Kaduna, Nigeria</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <span>+234 800 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <span>sales@spgadgets.ng</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6 text-accent">Stay Connected</h4>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="bg-gray-700 p-2 rounded-full hover:bg-primary transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="bg-gray-700 p-2 rounded-full hover:bg-primary transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="bg-gray-700 p-2 rounded-full hover:bg-primary transition-colors"><Instagram className="w-5 h-5" /></a>
            </div>
            <p className="text-xs text-gray-500">
              &copy; {new Date().getFullYear()} SP Gadgets. All rights reserved.
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
};
