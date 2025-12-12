import React from 'react';
import { Testimonial } from '../types';
import { Star, MapPin } from 'lucide-react';

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export const Testimonials: React.FC<TestimonialsProps> = ({ testimonials }) => {
  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-extrabold text-darkText mb-16">
          Trusted by Techies Across Nigeria
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative">
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-gray-600 mb-6 italic leading-relaxed">"{t.quote}"</p>
              
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  {t.name.charAt(0)}
                </div>
                <div className="ml-3">
                  <p className="text-sm font-bold text-darkText">{t.name}</p>
                  <div className="flex items-center text-xs text-gray-500 mt-0.5">
                    <MapPin className="w-3 h-3 mr-1" />
                    {t.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Newsletter: React.FC = () => {
  return (
    <section className="py-20 bg-primary/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-extrabold text-darkText mb-4">
          Don't Miss the Next Drop
        </h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          Join 5,000+ Nigerian professionals who get early access to our new arrivals and exclusive discount codes. No spam, just deals.
        </p>
        
        <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Enter your email address" 
            className="flex-1 appearance-none rounded-lg border border-gray-300 px-5 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shadow-sm"
          />
          <button className="bg-primary text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-primaryDark transition-all whitespace-nowrap">
            Subscribe Now
          </button>
        </form>
      </div>
    </section>
  );
};
