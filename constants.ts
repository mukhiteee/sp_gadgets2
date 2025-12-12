import { Product, Testimonial, Category } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'HP Spectre x360 14"',
    category: 'Ultrabook',
    price: 1450000,
    image: 'https://picsum.photos/id/1/400/300',
    specs: ['Core i7 12th Gen', '16GB RAM', '1TB SSD', 'OLED Touch'],
    isFeatured: true,
  },
  {
    id: '2',
    name: 'Dell XPS 15 9520',
    category: 'Business',
    price: 1850000,
    image: 'https://picsum.photos/id/3/400/300',
    specs: ['Core i9 12th Gen', '32GB RAM', '1TB SSD', 'RTX 3050 Ti'],
    isFeatured: true,
  },
  {
    id: '3',
    name: 'MacBook Pro 14 M2',
    category: 'Ultrabook',
    price: 2100000,
    image: 'https://picsum.photos/id/119/400/300',
    specs: ['M2 Pro Chip', '16GB Unified', '512GB SSD', 'Liquid Retina'],
    isFeatured: true,
  },
  {
    id: '4',
    name: 'Lenovo Legion 5 Pro',
    category: 'Gaming',
    price: 1250000,
    image: 'https://picsum.photos/id/180/400/300',
    specs: ['Ryzen 7 6800H', '16GB RAM', '1TB SSD', 'RTX 3070'],
    isFeatured: true,
  },
];

export const CATEGORIES: Category[] = [
  {
    id: 'cat-1',
    title: 'Business Laptops',
    description: 'Reliable workhorses for professionals.',
    image: 'https://picsum.photos/id/201/600/400',
  },
  {
    id: 'cat-2',
    title: 'Gaming Machines',
    description: 'High performance for work and play.',
    image: 'https://picsum.photos/id/250/600/400',
  },
  {
    id: 'cat-3',
    title: 'Ultrabooks',
    description: 'Lightweight, powerful, and elegant.',
    image: 'https://picsum.photos/id/48/600/400',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Chinedu Okafor',
    location: 'Lagos, Nigeria',
    role: 'Software Engineer',
    quote: 'I was skeptical about buying online, but SP Gadgets delivered my MacBook in perfect condition within 24 hours. The packaging was secure!',
  },
  {
    id: 't-2',
    name: 'Amina Yusuf',
    location: 'Abuja, FCT',
    role: 'Architect',
    quote: 'Best prices in the market for certified refurbished units. My Dell XPS works flawlessly. Highly recommended for professionals.',
  },
  {
    id: 't-3',
    name: 'Emeka Daniels',
    location: 'Kano, Nigeria',
    role: 'Student',
    quote: 'Great customer service! They helped me choose the right gaming laptop for my budget. Delivery to Kano was surprisingly fast.',
  },
];

export const TRUST_BRANDS = ['HP', 'DELL', 'APPLE', 'LENOVO', 'ASUS'];
export const LOGISTICS_PARTNERS = ['GIG Logistics', 'DHL'];
