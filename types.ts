export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  specs: string[];
  isFeatured: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface UserInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  role: string;
}

export interface Category {
  id: string;
  title: string;
  image: string;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}
