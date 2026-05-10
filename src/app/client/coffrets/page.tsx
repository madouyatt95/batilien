'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Gift, ShoppingCart, Users, Calendar, Star, Check } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

type Coffret = {
  id: string;
  name: string;
  description: string;
  occasion: string;
  products: { name: string; quantity: string }[];
  price: number;
  originalPrice: number;
  image: string;
  rating: number;
  orderCount: number;
};

const coffrets: Coffret[] = [
  {
    id: 'c1', name: 'Rénovation Salle de Bain Complète', description: 'Forfait clé en main pour rénover votre salle de bain. Démolition, plomberie, carrelage et pose des sanitaires.',
    occasion: 'Rénovation', products: [{ name: 'Démolition & Évacuation', quantity: 'Forfait' }, { name: 'Installation Plomberie', quantity: 'Forfait' }, { name: 'Pose Carrelage', quantity: '15m²' }, { name: 'Pose Sanitaires', quantity: 'Forfait' }],
    price: 450000, originalPrice: 500000, image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400&auto=format&fit=crop', rating: 4.8, orderCount: 42
  },
  {
    id: 'c2', name: 'Peinture Appartement (T3)', description: "Lessivage, sous-couche et 2 couches de peinture de finition (Blanc Satin). Jusqu'à 70m² au sol.",
    occasion: 'Aménagement', products: [{ name: 'Préparation Murs', quantity: 'Forfait' }, { name: 'Sous-couche', quantity: 'Forfait' }, { name: 'Peinture Finition', quantity: '2 Couches' }],
    price: 250000, originalPrice: 300000, image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&auto=format&fit=crop', rating: 4.9, orderCount: 84
  },
  {
    id: 'c3', name: 'Dépannage Plomberie Urgence', description: "Intervention d'urgence : recherche de fuite, réparation canalisation ou débouchage. Déplacement inclus.",
    occasion: 'Dépannage', products: [{ name: 'Déplacement Rapide', quantity: '1' }, { name: 'Recherche de fuite', quantity: '1' }, { name: 'Réparation', quantity: 'Forfait' }],
    price: 15000, originalPrice: 20000, image: 'https://images.unsplash.com/photo-1607472586893-edb57cbceb42?w=400&auto=format&fit=crop', rating: 4.7, orderCount: 156
  },
  {
    id: 'c4', name: 'Gros Œuvre - Dalle Béton', description: "Coulage de dalle béton armé pour terrasse ou garage. Main d'œuvre et matériaux inclus (jusqu'à 20m²).",
    occasion: 'Gros Œuvre', products: [{ name: 'Coffrage', quantity: 'Forfait' }, { name: 'Ferraillage', quantity: 'Treillis' }, { name: 'Béton B25', quantity: 'Toupie' }],
    price: 650000, originalPrice: 700000, image: 'https://images.unsplash.com/photo-1504307651254-35680f356f58?w=400&auto=format&fit=crop', rating: 4.6, orderCount: 12
  },
];

const occasions = ['Tous', 'Rénovation', 'Aménagement', 'Dépannage', 'Gros Œuvre'];

export default function CoffretsPage() {
  const router = useRouter();
  const [selectedOccasion, setSelectedOccasion] = useState('Tous');
  const [selectedCoffret, setSelectedCoffret] = useState<Coffret | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000); };

  const filtered = selectedOccasion === 'Tous' ? coffrets : coffrets.filter(c => c.occasion === selectedOccasion);

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', paddingBottom: 80 }}>
      <div className="page-header">
        <button onClick={() => router.back()}><ChevronLeft size={24} /></button>
        <h1>Forfaits Travaux</h1>
        <Gift size={22} color="var(--primary)" />
      </div>

      {/* Hero banner */}
      <div style={{ margin: '0 20px 20px', padding: 20, borderRadius: 16, background: 'linear-gradient(135deg, var(--primary), #166534)', color: '#fff', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', right: -20, top: -20, width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
        <Gift size={28} style={{ marginBottom: 8 }} />
        <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 6 }}>Prestations clés en main</h2>
        <p style={{ fontSize: 13, opacity: 0.85, lineHeight: 1.5 }}>Des forfaits complets pour vos travaux, avec artisans qualifiés et matériaux inclus.</p>
      </div>

      {/* Filters */}
      <div className="filter-pills" style={{ padding: '0 20px 16px' }}>
        {occasions.map(o => (
          <button key={o} className={`filter-pill ${selectedOccasion === o ? 'active' : ''}`} onClick={() => setSelectedOccasion(o)}>{o}</button>
        ))}
      </div>

      {/* Coffrets list */}
      <div style={{ padding: '0 20px' }}>
        {filtered.map(coffret => (
          <div key={coffret.id} className="card" style={{ marginBottom: 16, overflow: 'hidden', cursor: 'pointer' }} onClick={() => { setSelectedCoffret(coffret); setQuantity(1); }}>
            <img src={coffret.image} alt={coffret.name} style={{ width: '100%', height: 160, objectFit: 'cover' }} />
            <div style={{ padding: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{coffret.name}</h3>
                  <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 12, background: 'var(--primary-light)', color: 'var(--primary)', fontWeight: 600 }}>{coffret.occasion}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: 18, fontWeight: 800, color: 'var(--primary)' }}>{formatPrice(coffret.price)}</p>
                  <p style={{ fontSize: 12, color: 'var(--text-light)', textDecoration: 'line-through' }}>{formatPrice(coffret.originalPrice)}</p>
                </div>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.4, marginBottom: 10 }}>{coffret.description}</p>
              <div style={{ display: 'flex', gap: 10, fontSize: 12, color: 'var(--text-secondary)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Star size={12} fill="#FBBF24" color="#FBBF24" /> {coffret.rating}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><ShoppingCart size={12} /> {coffret.orderCount} commandés</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Gift size={12} /> {coffret.products.length} produits</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detail modal */}
      {selectedCoffret && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'flex-end' }} onClick={() => setSelectedCoffret(null)}>
          <div style={{ background: 'var(--surface)', width: '100%', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: '24px 24px 40px', maxHeight: '90vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h2 style={{ fontSize: 18, fontWeight: 700 }}>{selectedCoffret.name}</h2>
              <button onClick={() => setSelectedCoffret(null)} style={{ background: 'var(--bg)', width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', fontSize: 16 }}>✕</button>
            </div>

            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 20, lineHeight: 1.5 }}>{selectedCoffret.description}</p>

            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 10 }}>📦 Inclus dans le forfait</h3>
            <div className="card" style={{ padding: 14, marginBottom: 20 }}>
              {selectedCoffret.products.map((p, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: i < selectedCoffret.products.length - 1 ? '1px solid var(--border)' : 'none' }}>
                  <span style={{ fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}><Check size={14} color="var(--primary)" /> {p.name}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>{p.quantity}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <div>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Quantité</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 6 }}>
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} style={{ width: 36, height: 36, borderRadius: '50%', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface)', fontSize: 18 }}>−</button>
                  <span style={{ fontWeight: 800, fontSize: 18, width: 30, textAlign: 'center' }}>{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} style={{ width: 36, height: 36, borderRadius: '50%', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface)', fontSize: 18 }}>+</button>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Total</p>
                <p style={{ fontSize: 22, fontWeight: 800, color: 'var(--primary)' }}>{formatPrice(selectedCoffret.price * quantity)}</p>
                <p style={{ fontSize: 12, color: 'var(--text-light)', textDecoration: 'line-through' }}>{formatPrice(selectedCoffret.originalPrice * quantity)}</p>
              </div>
            </div>

            <button onClick={() => { setSelectedCoffret(null); showToast(`🎁 Demande de devis pour "${selectedCoffret.name}" envoyée !`); }} className="btn btn-primary btn-block btn-lg" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <ShoppingCart size={20} /> Demander un devis estimatif
            </button>
          </div>
        </div>
      )}

      {toast && (
        <div style={{ position: 'fixed', bottom: 100, left: 20, right: 20, background: '#18181B', color: '#fff', padding: 16, borderRadius: 16, boxShadow: '0 10px 25px rgba(0,0,0,0.2)', zIndex: 1100, fontSize: 14, fontWeight: 600, textAlign: 'center' }}>{toast}</div>
      )}
    </div>
  );
}
