import { Order, AdminStats, SalesDataPoint, TopProduct, RegionSales, ActivityItem, AlertItem } from '@/types';

export const mockOrders: Order[] = [
  {
    id: 'order-1',
    orderNumber: 'BL-2024-001',
    buyerId: 'client-1',
    buyerName: 'Abdoulaye Sy',
    items: [
      {
        productId: 'prod-1',
        productName: 'Ciment CEM II Sococim 50kg',
        productImage: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=300&h=300&fit=crop',
        quantity: 50,
        unit: 'Sac',
        unitPrice: 4500,
        total: 225000,
      },
      {
        productId: 'prod-2',
        productName: 'Fer à Béton Ø12mm (barre 12m)',
        productImage: 'https://images.unsplash.com/photo-1530982011887-3cc11cc85693?w=300&h=300&fit=crop',
        quantity: 20,
        unit: 'Barre',
        unitPrice: 5200,
        total: 104000,
      },
    ],
    subtotal: 329000,
    deliveryFee: 15000,
    total: 344000,
    status: 'en_preparation',
    paymentMethod: 'wave',
    deliveryAddress: '45 Cité Keur Gorgui, Dakar',
    createdAt: '2024-04-10T09:30:00Z',
    updatedAt: '2024-04-10T14:00:00Z',
  },
  {
    id: 'order-2',
    orderNumber: 'BL-2024-002',
    buyerId: 'client-pro-1',
    buyerName: 'SénéBTP Construction',
    items: [
      {
        productId: 'prod-5',
        productName: 'Sable de Rivière (m³)',
        productImage: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=300&h=300&fit=crop',
        quantity: 10,
        unit: 'm³',
        unitPrice: 15000,
        total: 150000,
      },
      {
        productId: 'prod-6',
        productName: 'Gravier Concassé 15/25 (m³)',
        productImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=300&h=300&fit=crop',
        quantity: 5,
        unit: 'm³',
        unitPrice: 18000,
        total: 90000,
      },
      {
        productId: 'prod-1',
        productName: 'Ciment CEM II Sococim 50kg',
        productImage: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=300&h=300&fit=crop',
        quantity: 100,
        unit: 'Sac',
        unitPrice: 4500,
        total: 450000,
      },
    ],
    subtotal: 690000,
    deliveryFee: 25000,
    total: 715000,
    status: 'livree',
    paymentMethod: 'orange_money',
    deliveryAddress: 'VDN, Lot 12 Mermoz, Dakar',
    createdAt: '2024-03-25T08:00:00Z',
    updatedAt: '2024-03-28T16:30:00Z',
  },
  {
    id: 'order-3',
    orderNumber: 'BL-2024-003',
    buyerId: 'client-1',
    buyerName: 'Abdoulaye Sy',
    items: [
      {
        productId: 'prod-3',
        productName: 'Peinture Batimat Blanc Satin 20L',
        productImage: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=300&h=300&fit=crop',
        quantity: 4,
        unit: 'Seau',
        unitPrice: 28000,
        total: 112000,
      },
      {
        productId: 'prod-4',
        productName: 'Carrelage Grès Cérame 60x60 Gris',
        productImage: 'https://images.unsplash.com/photo-1615971677499-5467cbab01c0?w=300&h=300&fit=crop',
        quantity: 25,
        unit: 'm²',
        unitPrice: 6500,
        total: 162500,
      },
    ],
    subtotal: 274500,
    deliveryFee: 10000,
    total: 284500,
    status: 'confirmee',
    paymentMethod: 'wave',
    deliveryAddress: '45 Cité Keur Gorgui, Dakar',
    createdAt: '2024-04-12T11:00:00Z',
    updatedAt: '2024-04-12T11:30:00Z',
  },
  {
    id: 'order-4',
    orderNumber: 'BL-2024-004',
    buyerId: 'client-1',
    buyerName: 'Abdoulaye Sy',
    items: [
      {
        productId: 'prod-7',
        productName: 'Disjoncteur Schneider 32A',
        productImage: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=300&h=300&fit=crop',
        quantity: 6,
        unit: 'Unité',
        unitPrice: 8500,
        total: 51000,
      },
      {
        productId: 'prod-15',
        productName: 'Câble Électrique 2.5mm² 100m',
        productImage: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=300&h=300&fit=crop',
        quantity: 3,
        unit: 'Rouleau',
        unitPrice: 18500,
        total: 55500,
      },
    ],
    subtotal: 106500,
    deliveryFee: 5000,
    total: 111500,
    status: 'en_attente',
    paymentMethod: 'carte',
    deliveryAddress: '45 Cité Keur Gorgui, Dakar',
    createdAt: '2024-04-14T15:00:00Z',
    updatedAt: '2024-04-14T15:00:00Z',
  },
  {
    id: 'order-5',
    orderNumber: 'BL-2024-005',
    buyerId: 'client-pro-1',
    buyerName: 'SénéBTP Construction',
    items: [
      {
        productId: 'prod-9',
        productName: 'Porte Intérieure Bois Massif',
        productImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=300&h=300&fit=crop',
        quantity: 8,
        unit: 'Unité',
        unitPrice: 45000,
        total: 360000,
      },
    ],
    subtotal: 360000,
    deliveryFee: 20000,
    total: 380000,
    status: 'expediee',
    paymentMethod: 'wave',
    deliveryAddress: 'Chantier Résidence Almadies, Dakar',
    createdAt: '2024-04-08T10:00:00Z',
    updatedAt: '2024-04-11T09:00:00Z',
  },
];

export const adminStats: AdminStats = {
  totalUsers: 8540,
  totalArtisans: 1250,
  totalBuyers: 7290,
  totalOrders: 2845,
  totalSales: 185600000,
  totalCommissions: 9280000,
  conversionRate: 14.2,
  averageCart: 65200,
  deliveryOnTime: 92.8,
  satisfactionRate: 4.5,
};

export const salesData: SalesDataPoint[] = [
  { date: '1 mai', sales: 22000000, orders: 280 },
  { date: '6 mai', sales: 28000000, orders: 340 },
  { date: '11 mai', sales: 25000000, orders: 310 },
  { date: '16 mai', sales: 35000000, orders: 450 },
  { date: '21 mai', sales: 31000000, orders: 390 },
  { date: '26 mai', sales: 29000000, orders: 360 },
  { date: '31 mai', sales: 33000000, orders: 420 },
];

export const topProducts: TopProduct[] = [
  { id: 'prod-1', name: 'Ciment Sococim 50kg', image: '🧱', totalSales: 45800000, totalOrders: 1520, quantity: '10 180 Sacs' },
  { id: 'prod-2', name: 'Fer à Béton Ø12mm', image: '🔩', totalSales: 38200000, totalOrders: 980, quantity: '7 346 Barres' },
  { id: 'prod-5', name: 'Sable de Rivière', image: '⛰️', totalSales: 27800000, totalOrders: 620, quantity: '1 853 m³' },
  { id: 'prod-3', name: 'Peinture Batimat 20L', image: '🎨', totalSales: 21500000, totalOrders: 485, quantity: '768 Seaux' },
  { id: 'prod-4', name: 'Carrelage 60x60', image: '🔲', totalSales: 19800000, totalOrders: 410, quantity: '3 046 m²' },
];

export const regionSales: RegionSales[] = [
  { region: 'Dakar', sales: 68500000, percentage: 36.9 },
  { region: 'Thiès', sales: 35200000, percentage: 19.0 },
  { region: 'Saint-Louis', sales: 24800000, percentage: 13.4 },
  { region: 'Ziguinchor', sales: 18600000, percentage: 10.0 },
  { region: 'Kaolack', sales: 15200000, percentage: 8.2 },
];

export const recentActivity: ActivityItem[] = [
  { id: 'act-1', message: 'Nouvel artisan inscrit : Entreprise Diop BTP', time: 'Il y a 5 min', type: 'user' },
  { id: 'act-2', message: 'Devis #BL-2024-1258 accepté', time: 'Il y a 12 min', type: 'order' },
  { id: 'act-3', message: "Paiement d'acompte reçu : 715 000 FCFA", time: 'Il y a 18 min', type: 'payment' },
  { id: 'act-4', message: 'Nouveau service : Rénovation Salle de Bain', time: 'Il y a 25 min', type: 'product' },
  { id: 'act-5', message: 'Réclamation ouverte : Retard intervention plomberie', time: 'Il y a 42 min', type: 'complaint' },
];

export const alerts: AlertItem[] = [
  { id: 'alert-1', label: 'Artisans/Prestataires en attente de vérification', count: 18, type: 'warning' },
  { id: 'alert-2', label: 'Matériel de location indisponible', count: 12, type: 'danger' },
  { id: 'alert-3', label: 'Chantiers en attente de démarrage', count: 27, type: 'warning' },
  { id: 'alert-4', label: 'Réclamations chantiers non traitées', count: 6, type: 'danger' },
  { id: 'alert-5', label: 'Factures en attente de paiement', count: 9, type: 'info' },
];

export const artisanMonthlyStats = {
  totalSales: 8450000,
  totalOrders: 42,
  productsSold: '850 Sacs',
  productViews: 5680,
  favorites: 89,
  clients: 35,
  salesGrowth: 22,
  ordersGrowth: 15,
  productsSoldGrowth: 18,
  viewsGrowth: 28,
  favoritesGrowth: 12,
  clientsGrowth: 10,
  netProfit: 1680000,
  profitGrowth: 25,
};

export const artisanSalesData: SalesDataPoint[] = [
  { date: '1 mai', sales: 950000, orders: 5 },
  { date: '6 mai', sales: 1800000, orders: 8 },
  { date: '11 mai', sales: 1200000, orders: 6 },
  { date: '16 mai', sales: 2500000, orders: 10 },
  { date: '21 mai', sales: 2100000, orders: 9 },
  { date: '26 mai', sales: 1850000, orders: 7 },
  { date: '31 mai', sales: 8450000, orders: 42 },
];

// Alias for backward compatibility
export { mockOrders as orders };
