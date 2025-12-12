import React, { useState } from 'react';
import { Header, Footer } from './components/Layout';
import { Hero, TrustBar, FeaturesSection, FlagshipFeature } from './components/HomeSections';
import { CategoryGrid, FeaturedProducts } from './components/ProductSections';
import { Testimonials, Newsletter } from './components/SocialProof';
import { ChatWidget } from './components/ChatWidget';
import { PRODUCTS, CATEGORIES, TESTIMONIALS } from './constants';
import { CartProvider } from './context/CartContext';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';

function AppContent() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Filter products based on search
  const filteredProducts = PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.specs.some(spec => spec.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="font-sans text-darkText bg-[#FAFAFA] min-h-screen">
      <Header onSearch={setSearchQuery} searchValue={searchQuery} />
      
      <main>
        {/* Only show Hero/Trust/Cat if not searching to focus on results, or just keep them? 
            Let's keep them for landing page feel, but scroll to products on search. */}
        <Hero />
        <TrustBar />
        <CategoryGrid categories={CATEGORIES} />
        
        <FeaturedProducts 
            products={filteredProducts} 
            title={searchQuery ? `Results for "${searchQuery}"` : "Featured Arrivals"} 
        />
        
        <FlagshipFeature />
        <FeaturesSection />
        <Testimonials testimonials={TESTIMONIALS} />
        <Newsletter />
      </main>

      <Footer />
      <ChatWidget />
      
      {/* Overlay Components */}
      <CartDrawer onCheckout={() => setIsCheckoutOpen(true)} />
      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;
