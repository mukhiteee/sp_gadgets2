import React from 'react';
import { TRUST_BRANDS, LOGISTICS_PARTNERS } from '../constants';
import { ShieldCheck, Truck, Clock, ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32 pt-20 px-4 sm:px-6 lg:px-8">
          <main className="mt-10 mx-auto max-w-7xl sm:mt-12 md:mt-16 lg:mt-20 xl:mt-28">
            <div className="sm:text-center lg:text-left">
              <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-primary uppercase bg-primary/10 rounded-full">
                #1 Certified Gadget Plug
              </span>
              <h1 className="text-4xl tracking-tight font-extrabold text-darkText sm:text-5xl md:text-6xl">
                <span className="block xl:inline">Premium Tech,</span>{' '}
                <span className="block text-primary">Zero Worries.</span>
              </h1>
              <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                Experience nationwide delivery on certified, high-performance laptops. From gaming beasts to sleek ultrabooks, get quality you can trust from Kaduna to Lagos.
              </p>
              <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                <div className="rounded-md shadow">
                  <a href="#products" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primaryDark md:py-4 md:text-lg md:px-10 transition-all">
                    Explore Deals Today
                  </a>
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-3">
                  <a href="#features" className="w-full flex items-center justify-center px-8 py-3 border border-gray-200 text-base font-medium rounded-md text-primary bg-gray-50 hover:bg-gray-100 md:py-4 md:text-lg md:px-10 transition-all">
                    View Warranty
                  </a>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 bg-gray-100 flex items-center justify-center">
        <img
          className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full opacity-90 hover:opacity-100 transition-opacity duration-700"
          src="https://picsum.photos/id/1/1200/800"
          alt="Premium Laptop"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/50 to-transparent lg:via-transparent"></div>
      </div>
    </section>
  );
};

export const TrustBar: React.FC = () => {
  return (
    <div className="bg-gray-50 border-y border-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
           <div className="flex items-center gap-2">
             <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Authorized Dealer:</span>
             <div className="flex gap-4 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
                {TRUST_BRANDS.map(brand => (
                    <span key={brand} className="text-lg font-bold text-gray-600">{brand}</span>
                ))}
             </div>
           </div>
           <div className="h-4 w-px bg-gray-300 hidden md:block"></div>
           <div className="flex items-center gap-2">
             <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Delivery Partners:</span>
             <div className="flex gap-4 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
                {LOGISTICS_PARTNERS.map(partner => (
                    <span key={partner} className="text-lg font-bold text-gray-600 italic">{partner}</span>
                ))}
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base text-primary font-semibold tracking-wide uppercase">Why Choose SP Gadgets?</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-darkText sm:text-4xl">
            We don't just sell tech, we sell <span className="text-accent">peace of mind.</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="relative p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <h3 className="mt-6 text-xl font-bold text-darkText text-center">Certified 12-Month Warranty</h3>
            <p className="mt-4 text-gray-500 text-center leading-relaxed">
              Every device undergoes a 25-point quality check. We stand by our products with a solid one-year warranty on all laptops.
            </p>
          </div>

          <div className="relative p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow duration-300">
             <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg">
              <Truck className="w-6 h-6 text-white" />
            </div>
            <h3 className="mt-6 text-xl font-bold text-darkText text-center">Secure Nationwide Shipping</h3>
            <p className="mt-4 text-gray-500 text-center leading-relaxed">
              Whether you are in Lagos, Port Harcourt, or Maiduguri, our partners (GIG/DHL) ensure your gadget arrives safe and fast.
            </p>
          </div>

          <div className="relative p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow duration-300">
             <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <h3 className="mt-6 text-xl font-bold text-darkText text-center">24/7 Local Support</h3>
            <p className="mt-4 text-gray-500 text-center leading-relaxed">
              Real humans, not bots. Our Kaduna-based support team is always available to help you set up or troubleshoot.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export const FlagshipFeature: React.FC = () => {
  return (
    <section className="py-20 bg-darkText text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="relative mb-12 lg:mb-0">
             <div className="absolute -inset-4 bg-accent/20 rounded-full blur-3xl opacity-50"></div>
             <img 
               src="https://picsum.photos/id/119/600/600" 
               alt="MacBook Pro M2" 
               className="relative rounded-2xl shadow-2xl border border-gray-700 w-full object-cover transform hover:scale-[1.02] transition-transform duration-500"
             />
          </div>
          
          <div>
            <div className="inline-flex items-center px-4 py-2 rounded-full border border-accent/30 bg-accent/10 text-accent mb-6">
              <span className="w-2 h-2 rounded-full bg-accent mr-2 animate-pulse"></span>
              <span className="text-sm font-semibold tracking-wide uppercase">Flagship Deal of the Week</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
              Apple MacBook Pro 14" <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-accent">M2 Pro Chip</span>
            </h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Crush your workflow with the new M2 Pro. Featuring a stunning Liquid Retina XDR display and all-day battery life. This is the ultimate tool for Nigerian creators.
            </p>
            
            <ul className="space-y-4 mb-10">
              {['12-Core CPU & 19-Core GPU', '16GB Unified Memory', '512GB Ultra-fast SSD', 'Liquid Retina XDR Display'].map((spec, i) => (
                <li key={i} className="flex items-center text-gray-300">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mr-3 text-primary">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  {spec}
                </li>
              ))}
            </ul>

            <button className="group bg-primary hover:bg-white hover:text-primary text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 flex items-center gap-2">
              Buy Now for ₦2,100,000
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
