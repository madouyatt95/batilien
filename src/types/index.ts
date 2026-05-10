// ============================================================
// BÂTILIEN — Types TypeScript
// ============================================================

export type UserRole = 'client' | 'client_pro' | 'artisan' | 'admin';

export interface User {
  id: string;
  name: string;
  firstName: string;
  email: string;
  phone: string;
  role: UserRole;
  photo: string;
  city: string;
  region: string;
  createdAt: string;
}

export interface BuyerProfile extends User {
  role: 'client' | 'client_pro';
  isPro: boolean;
  ninea?: string;
  addresses: Address[];
  favorites: string[];
}

export interface ArtisanProfile extends User {
  role: 'artisan';
  companyName: string;
  experience: string;
  metiers: string[];
  isVerified: boolean;
  rating: number;
  reviewCount: number;
  balance: number;
  memberSince: string;
  lat?: number;
  lng?: number;
}

export interface AdminProfile extends User {
  role: 'admin';
  isSuperAdmin: boolean;
}

export interface ArtisanRequest {
  id: string;
  userId: string;
  userName: string;
  companyName: string;
  region: string;
  metiers: string;
  status: 'en_attente' | 'approuve' | 'rejete';
  createdAt: string;
}

export interface Tender {
  id: string;
  buyerName: string;
  buyerCompany: string;
  product?: string;
  serviceType?: string;
  quantity?: number;
  unit?: string;
  location?: string;
  deliveryLocation?: string;
  maxBudget: number;
  deadline: string;
  description: string;
  documents?: string[];
  artisansNeeded?: number;
  status: 'ouvert' | 'en_analyse' | 'attribue' | 'termine' | 'ferm\u00e9';
  bidsCount: number;
  createdAt: string;
}

export interface TenderBid {
  id: string;
  tenderId: string;
  artisanName: string;
  priceEstimate: number;
  availabilityDate: string;
  message: string;
  createdAt: string;
}

export interface Address {
  id: string;
  label: string;
  street: string;
  city: string;
  region: string;
}

export interface Post {
  id: string;
  artisanId: string;
  artisanName: string;
  artisanAvatar: string;
  type: 'chantier' | 'avant_apres' | 'conseil' | 'realisation';
  images: string[]; // Si type='avant_apres', [image_avant, image_apres]
  caption: string;
  likes: number;
  comments: number;
  location: string;
  tags: string[];
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  bgColor: string;
  productCount: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  promoEndDate?: string;
  unit: string;
  currency: string;
  stock: number;
  description: string;
  images: string[];
  artisanId: string;
  artisanName: string;
  companyName: string;
  region: string;
  city: string;
  status: 'en_vente' | 'en_rupture' | 'brouillon';
  isAvailable: boolean;
  isLowStock: boolean;
  isOrganic: boolean;
  delivery: boolean;
  freeDelivery: boolean;
  rating: number;
  reviewCount: number;
  views: number;
  createdAt: string;
  isPreorder?: boolean;
  availabilityDate?: string;
  minProOrderQuantity?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  buyerId: string;
  buyerName: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: 'en_attente' | 'confirmee' | 'en_preparation' | 'expediee' | 'livree' | 'annulee';
  paymentMethod: string;
  deliveryAddress: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  total: number;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userPhoto: string;
  productId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Payment {
  id: string;
  orderId: string;
  amount: number;
  method: 'wave' | 'orange_money' | 'carte' | 'livraison';
  status: 'en_attente' | 'complete' | 'echoue';
  createdAt: string;
}

export interface Withdrawal {
  id: string;
  artisanId: string;
  amount: number;
  method: string;
  status: 'en_attente' | 'traite' | 'refuse';
  createdAt: string;
}

export interface Complaint {
  id: string;
  userId: string;
  userName: string;
  orderId: string;
  subject: string;
  message: string;
  status: 'ouvert' | 'en_cours' | 'resolu' | 'ferme';
  priority: 'basse' | 'moyenne' | 'haute' | 'urgente';
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'commande' | 'paiement' | 'stock' | 'message' | 'reclamation' | 'systeme';
  isRead: boolean;
  createdAt: string;
}

export interface AdminStats {
  totalUsers: number;
  totalArtisans: number;
  totalBuyers: number;
  totalOrders: number;
  totalSales: number;
  totalCommissions: number;
  conversionRate: number;
  averageCart: number;
  deliveryOnTime: number;
  satisfactionRate: number;
}

export interface SalesDataPoint {
  date: string;
  sales: number;
  orders: number;
}

export interface TopProduct {
  id: string;
  name: string;
  image: string;
  totalSales: number;
  totalOrders: number;
  quantity: string;
}

export interface RegionSales {
  region: string;
  sales: number;
  percentage: number;
}

export interface ActivityItem {
  id: string;
  message: string;
  time: string;
  type: 'user' | 'order' | 'payment' | 'product' | 'complaint';
}

export interface AlertItem {
  id: string;
  label: string;
  count: number;
  type: 'warning' | 'danger' | 'info';
}
