'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { products } from '@/data/mock-products';
import { mockPosts } from '@/data/mock-posts';
import { ChevronLeft, Check, Phone, Grid, ShoppingBag, Star, Shield, ArrowLeft } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

const producers = [
  { id: 'artisan-1', name: 'Amadou Ba', farm: 'Ba BTP', region: 'Kolda', bio: 'Artisan polyvalent spécialisé en gros œuvre, maçonnerie et rénovation. Certifié BâtiLien. 🛠️🏗️', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop', cover: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=250&fit=crop', verified: true, rating: 4.7, reviewCount: 67, memberSince: '2020', specialties: ['Maçonnerie', 'Gros Œuvre', 'Rénovation'], followers: 1240, following: 45 },
  { id: 'artisan-2', name: 'Ousmane Diallo', farm: 'Diallo Électricité', region: 'Fatick', bio: 'Électricien qualifié et plombier. Interventions rapides, normes NF C 15-100. ⚡🔧', photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop', cover: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&h=250&fit=crop', verified: true, rating: 4.5, reviewCount: 43, memberSince: '2021', specialties: ['Électricité', 'Plomberie'], followers: 856, following: 12 },
  { id: 'artisan-3', name: 'Alpha Ndiaye', farm: 'Alpha Matériaux', region: 'Thiès', bio: 'Fournisseur de matériaux de construction : ciment, fer, sable, gravier. Livraison rapide. 🚚🧱', photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop', cover: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?w=600&h=250&fit=crop', verified: false, rating: 4.3, reviewCount: 28, memberSince: '2022', specialties: ['Matériaux', 'Fourniture'], followers: 320, following: 8 },
  { id: 'artisan-4', name: 'Mariama Sow', farm: 'Sow Déco & Peinture', region: 'Ziguinchor', bio: 'Coopérative d\'artisanes spécialisées en peinture décorative et finitions haut de gamme. 🎨✨', photo: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop', cover: 'https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=600&h=250&fit=crop', verified: true, rating: 4.8, reviewCount: 52, memberSince: '2019', specialties: ['Peinture', 'Décoration'], followers: 2100, following: 150 },
];

export default function ArtisanPremiumProfilePage() {
  const router = useRouter();
  const params = useParams();
  const artisanId = params.id as string;

  const [activeTab, setActiveTab] = useState<'portfolio' | 'boutique'>('portfolio');
  const [isFollowing, setIsFollowing] = useState(false);

  const artisan = producers.find(p => p.id === artisanId) || producers[0];
  const artisanProducts = products.filter(p => p.artisanId === artisan.id && p.isAvailable);
  const artisanPosts = mockPosts.filter(p => p.artisanId === artisan.id);

  const highlights = [
    { label: 'Chantiers', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=100&h=100&fit=crop' },
    { label: 'Avant/Après', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=100&h=100&fit=crop' },
    { label: 'Matériaux', image: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=100&h=100&fit=crop' },
  ];

  return (
    <div style={{ background: '#fff', minHeight: '100vh', paddingBottom: 100 }}>
      {/* ═══ Header (Instagram Style) ═══ */}
      <div style={{ position: 'sticky', top: 0, zIndex: 50, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <button onClick={() => router.back()}><ArrowLeft size={24} color="#1E3A5F" /></button>
          <h1 style={{ fontSize: 16, fontWeight: 800, color: '#1E3A5F', display: 'flex', alignItems: 'center', gap: 6 }}>
            {artisan.companyName || artisan.farm}
            {artisan.verified && <Check size={14} color="#fff" style={{ background: '#3B82F6', borderRadius: '50%', padding: 2 }} />}
          </h1>
        </div>
      </div>

      {/* ═══ Top Info Profile ═══ */}
      <div style={{ padding: '16px 20px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          {/* Avatar */}
          <div style={{ position: 'relative' }}>
            <div style={{ width: 86, height: 86, borderRadius: '50%', background: 'linear-gradient(45deg, #F59E0B, #EF4444, #8B5CF6)', padding: 3 }}>
              <img src={artisan.photo} alt={artisan.name} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', border: '3px solid #fff' }} />
            </div>
          </div>
          
          {/* Stats */}
          <div style={{ display: 'flex', gap: 24, textAlign: 'center', flex: 1, justifyContent: 'center' }}>
            <div>
              <p style={{ fontSize: 16, fontWeight: 800, color: '#1E3A5F' }}>{artisanPosts.length > 0 ? artisanPosts.length : 12}</p>
              <p style={{ fontSize: 12, color: '#64748B' }}>Posts</p>
            </div>
            <div>
              <p style={{ fontSize: 16, fontWeight: 800, color: '#1E3A5F' }}>{(artisan.followers + (isFollowing ? 1 : 0)).toLocaleString()}</p>
              <p style={{ fontSize: 12, color: '#64748B' }}>Abonnés</p>
            </div>
            <div>
              <p style={{ fontSize: 16, fontWeight: 800, color: '#1E3A5F' }}>{artisan.rating} ⭐</p>
              <p style={{ fontSize: 12, color: '#64748B' }}>({artisan.reviewCount} avis)</p>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div>
          <p style={{ fontSize: 14, fontWeight: 700, color: '#1E3A5F' }}>{artisan.name}</p>
          <p style={{ fontSize: 13, color: '#64748B', marginBottom: 4 }}>📍 {artisan.region}, Sénégal</p>
          <p style={{ fontSize: 14, color: '#1E3A5F', lineHeight: 1.4, whiteSpace: 'pre-wrap' }}>{artisan.bio}</p>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
            {artisan.specialties.map(s => (
              <span key={s} style={{ background: '#F1F5F9', color: '#3B82F6', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 12 }}>{s}</span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
          <button 
            onClick={() => setIsFollowing(!isFollowing)}
            style={{ flex: 1, padding: '8px 0', borderRadius: 8, fontSize: 14, fontWeight: 700, border: 'none', background: isFollowing ? '#E2E8F0' : '#3B82F6', color: isFollowing ? '#1E3A5F' : '#fff' }}
          >
            {isFollowing ? 'Abonné' : 'Suivre'}
          </button>
          <button style={{ flex: 1, padding: '8px 0', borderRadius: 8, fontSize: 14, fontWeight: 700, border: 'none', background: '#F1F5F9', color: '#1E3A5F' }}>
            Contacter
          </button>
          <button style={{ padding: '8px 12px', borderRadius: 8, border: 'none', background: '#F1F5F9', color: '#1E3A5F', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Phone size={18} />
          </button>
        </div>

        {/* CTA Devis */}
        <button style={{ width: '100%', marginTop: 8, padding: '10px 0', borderRadius: 8, fontSize: 14, fontWeight: 700, border: 'none', background: 'linear-gradient(135deg, #1E3A5F, #0F172A)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <Shield size={16} /> Demander un Devis Officiel
        </button>
      </div>

      {/* ═══ Highlights (Stories) ═══ */}
      <div style={{ padding: '20px 20px 10px', overflowX: 'auto', display: 'flex', gap: 16, scrollbarWidth: 'none' }}>
        {highlights.map((h, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, flexShrink: 0 }}>
            <div style={{ width: 60, height: 60, borderRadius: '50%', padding: 2, border: '1px solid #CBD5E1' }}>
              <img src={h.image} alt={h.label} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', border: '2px solid #fff' }} />
            </div>
            <span style={{ fontSize: 11, color: '#1E3A5F', fontWeight: 600 }}>{h.label}</span>
          </div>
        ))}
      </div>

      {/* ═══ Tabs ═══ */}
      <div style={{ display: 'flex', borderBottom: '1px solid rgba(0,0,0,0.05)', marginTop: 10 }}>
        <button 
          onClick={() => setActiveTab('portfolio')}
          style={{ flex: 1, padding: '12px 0', display: 'flex', justifyContent: 'center', borderBottom: activeTab === 'portfolio' ? '2px solid #1E3A5F' : '2px solid transparent', color: activeTab === 'portfolio' ? '#1E3A5F' : '#94A3B8' }}
        >
          <Grid size={24} />
        </button>
        <button 
          onClick={() => setActiveTab('boutique')}
          style={{ flex: 1, padding: '12px 0', display: 'flex', justifyContent: 'center', borderBottom: activeTab === 'boutique' ? '2px solid #1E3A5F' : '2px solid transparent', color: activeTab === 'boutique' ? '#1E3A5F' : '#94A3B8' }}
        >
          <ShoppingBag size={24} />
        </button>
      </div>

      {/* ═══ Tab Content ═══ */}
      <div style={{ minHeight: 300 }}>
        {activeTab === 'portfolio' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2 }}>
            {/* Si l'artisan a des posts dans le mock, on les affiche, sinon placeholders */}
            {artisanPosts.length > 0 ? (
              artisanPosts.map(post => (
                <div key={post.id} style={{ aspectRatio: '1/1', background: '#E2E8F0', position: 'relative' }}>
                  <img src={post.images[0]} alt="Post" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  {post.images.length > 1 && <div style={{ position: 'absolute', top: 4, right: 4, background: 'rgba(0,0,0,0.5)', padding: 4, borderRadius: 4 }}><Grid size={12} color="#fff" /></div>}
                </div>
              ))
            ) : (
              // Placeholders
              [1,2,3,4,5,6].map(i => (
                <div key={i} style={{ aspectRatio: '1/1', background: '#F1F5F9' }}>
                  <img src={`https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=300&h=300&fit=crop&sig=${i}`} alt="Post" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'boutique' && (
          <div style={{ padding: 16 }}>
            {artisanProducts.length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {artisanProducts.map(product => (
                  <div key={product.id} onClick={() => router.push(`/client/produit/${product.id}`)} style={{ border: '1px solid #E2E8F0', borderRadius: 12, overflow: 'hidden' }}>
                    <div style={{ aspectRatio: '1/1', background: '#F1F5F9' }}>
                      <img src={product.images[0]} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ padding: 10 }}>
                      <p style={{ fontSize: 13, fontWeight: 700, color: '#1E3A5F', marginBottom: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{product.name}</p>
                      <p style={{ fontSize: 14, fontWeight: 800, color: '#3B82F6' }}>{formatPrice(product.price)}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ padding: 40, textAlign: 'center', color: '#64748B' }}>
                <ShoppingBag size={48} style={{ margin: '0 auto 16px', opacity: 0.5 }} />
                <p>Cet artisan n'a pas encore de produits ou services en vente directe.</p>
              </div>
            )}
          </div>
        )}
      </div>

    </div>
  );
}
