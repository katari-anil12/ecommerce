export type CategorySlug =
  | 'all'
  | 'mens-fashion'
  | 'womens-fashion'
  | 'hoodies'
  | 'jackets'
  | 'shoes'
  | 'accessories';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: Exclude<CategorySlug, 'all'>;
  categoryLabel: string;
  collections: ('explore' | 'trending' | 'mens' | 'womens')[];
  featured?: boolean;
  rating: number;
  reviewCount: number;
  badge?: string;
  image: string;
  imagePosition?: string;
  gallery: string[];
  shortDescription: string;
  description: string;
  materials: string[];
  care: string;
  sizes: string[];
  colors: ProductColor[];
  inStock: boolean;
}

export interface CategoryInfo {
  id: Exclude<CategorySlug, 'all'>;
  title: string;
  subtitle: string;
  itemCount: number;
  image: string;
  imagePosition?: string;
  editorialNote: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  size: string;
  color: string;
}

export interface ShippingDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  deliveryMethod: 'standard' | 'express';
  paymentMethod: 'card-preview' | 'cod-preview';
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  items: Array<{
    productId: string;
    name: string;
    price: number;
    quantity: number;
    size: string;
    color: string;
    image: string;
  }>;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  shippingDetails: ShippingDetails;
  status: 'Confirmed — Preparing Shipment' | 'Dispatched';
}
