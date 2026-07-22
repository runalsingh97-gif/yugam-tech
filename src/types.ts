export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number; // in INR ₹
  originalPrice: number;
  rating: number;
  reviewCount: number;
  category: 'Audio' | 'Wearables' | 'AR/VR' | 'Peripherals' | 'Laptops' | 'Accessories';
  tags: string[]; // e.g., ['Best Seller', 'Trending', 'Flagship']
  image: string;
  gallery: string[];
  specs: { [key: string]: string };
  inStock: boolean;
  stockLeft?: number;
  isNew?: boolean;
  description: string;
  features: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface Review {
  id: string;
  userName: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
}

export interface OrderDetails {
  orderId: string;
  items: CartItem[];
  subtotal: number;
  gstAmount: number;
  discount: number;
  total: number;
  shippingAddress: {
    fullName: string;
    phone: string;
    addressLine: string;
    city: string;
    state: string;
    pincode: string;
  };
  paymentMethod: 'upi' | 'card' | 'netbanking' | 'cod';
  upiId?: string;
  orderDate: string;
  estimatedDelivery: string;
}
