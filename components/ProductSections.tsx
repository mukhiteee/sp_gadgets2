import React from 'react';
import { Product, Category } from '../types';
import { Eye, ShoppingCart, SearchX } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CategoryGridProps {
  categories: Category[];
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ categories }) => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-darkText mb-8">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <div key={cat.id} className="group relative rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer h-64 md:h-80">
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors z-10"></div>
              <img 
                src={cat.image} 
                alt={cat.title} 
                className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 z-20 text-white">
                <h3 className="text-2xl font-bold mb-2">{cat.title}</h3>
                <p className="text-sm text-gray-200 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  {cat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 flex flex-col h-full">
      <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-bold text-darkText rounded-md shadow-sm border border-gray-100">
            {product.category}
          </span>
        </div>
        
        {/* Hover Actions */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button className="p-3 bg-white text-darkText rounded-full hover:bg-primary hover:text-white transition-colors shadow-lg transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75">
            <Eye className="w-5 h-5" />
          </button>
          <button 
            onClick={() => addToCart(product)}
            className="p-3 bg-primary text-white rounded-full hover:bg-primaryDark transition-colors shadow-lg transform translate-y-4 group-hover:translate-y-0 duration-300 delay-100"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-darkText mb-1 line-clamp-1 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <p className="text-xs text-gray-500 mb-3 line-clamp-1">{product.specs.join(' • ')}</p>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-lg font-bold text-accent">
            ₦{product.price.toLocaleString()}
          </span>
          <button 
             onClick={() => addToCart(product)}
             className="text-xs font-bold text-primary hover:underline md:hidden"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

interface FeaturedProductsProps {
  products: Product[];
  title?: string;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ products, title = "Featured Arrivals" }) => {
  return (
    <section id="products" className="py-20 bg-gray-50 min-h-[500px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-extrabold text-darkText">{title}</h2>
            <p className="mt-2 text-gray-500">
               {products.length} {products.length === 1 ? 'item' : 'items'} found.
            </p>
          </div>
          <a href="#" className="hidden sm:flex items-center text-primary font-semibold hover:text-primaryDark transition-colors">
            View All Inventory <span className="ml-2">→</span>
          </a>
        </div>

        {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
            </div>
        ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <SearchX className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-700">No products found</h3>
                <p className="text-gray-500 max-w-xs mx-auto mt-2">
                    We couldn't find any laptops matching your search. Try different keywords or browse our categories.
                </p>
            </div>
        )}
        
        <div className="mt-10 sm:hidden">
          <a href="#" className="block w-full py-3 px-4 border border-gray-300 rounded-md text-center font-medium text-darkText bg-white hover:bg-gray-50">
            View All Inventory
          </a>
        </div>
      </div>
    </section>
  );
};
