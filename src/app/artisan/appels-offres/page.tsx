'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Gavel, MapPin, Calendar, Send, Clock, Star, X, FileText, Users } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { Tender } from '@/types';

export default function AppelsOffresArtisanPage() {
  const router = useRouter();
  const [selectedTender, setSelectedTender] = useState<Tender | null>(null);
  const [bidSent, setBidSent] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000); };

  const [tenders] = useState<Tender[]>([
    {
      id: 'tender-1', buyerName: 'M. Seck', buyerCompany: 'Immobilière Sacré-Cœur',
      product: 'Sous-traitance Peinture — Immeuble R+3', quantity: 1, unit: 'Lot', maxBudget: 3500000,
      deadline: '2024-06-20', deliveryLocation: 'Sacré-Cœur, Dakar',
      description: 'Peinture intérieure et extérieure d\'un immeuble R+3, 12 appartements. Fourniture et main-d\'œuvre. Peinture acrylique haut de gamme.',
      status: 'ouvert', bidsCount: 6, createdAt: '2024-05-15',
    },
    {
      id: 'tender-2', buyerName: 'Mme Diallo', buyerCompany: 'Promoteur Les Almadies Résidences',
      product: 'Lot Plomberie — Résidence Les Almadies', quantity: 1, unit: 'Lot', maxBudget: 8500000,
      deadline: '2024-07-01', deliveryLocation: 'Les Almadies, Dakar',
      description: 'Installation plomberie complète pour résidence de 20 appartements. Alimentation eau, évacuation, pose sanitaires. Plans disponibles.',
      status: 'ouvert', bidsCount: 9, createdAt: '2024-05-18',
    },
    {
      id: 'tender-3', buyerName: 'Ibrahima', buyerCompany: 'SCI Diamniadio Habitat',
      product: 'Gros Œuvre — Extension Villa Saly', quantity: 1, unit: 'Chantier', maxBudget: 25000000,
      deadline: '2024-08-15', deliveryLocation: 'Saly Portudal, Mbour',
      description: 'Extension de 80m² d\'une villa existante. Fondations, élévation, toiture terrasse. Délai 4 mois. Assurance décennale exigée.',
      status: 'ouvert', bidsCount: 4, createdAt: '2024-05-10',
    },
    {
      id: 'tender-4', buyerName: 'Ousmane', buyerCompany: 'Mairie de Thiès',
      product: 'Terrassement — Lotissement Zone Nord', quantity: 5000, unit: 'm²', maxBudget: 15000000,
      deadline: '2024-07-30', deliveryLocation: 'Zone Nord, Thiès',
      description: 'Terrassement et VRD pour nouveau lotissement de 50 parcelles. Engins lourds requis. Étude de sol fournie.',
      status: 'ouvert', bidsCount: 7, createdAt: '2024-05-12',
    },
    {
      id: 'tender-5', buyerName: 'Awa', buyerCompany: 'Hôtel Teranga Dakar',
      product: 'Pose Carrelage — Hall & Restaurant', quantity: 450, unit: 'm²', maxBudget: 4500000,
      deadline: '2024-06-25', deliveryLocation: 'Plateau, Dakar',
      description: 'Pose de carrelage grès cérame 60x60 dans le hall d\'accueil et la salle de restaurant. Joints époxy. Travail de nuit possible.',
      status: 'ouvert', bidsCount: 11, createdAt: '2024-05-20',
    },
  ]);

  const handleBid = (tenderId: string) => {
    setBidSent(prev => [...prev, tenderId]);
    setSelectedTender(null);
    showToast('✅ Votre offre a été envoyée avec succès au donneur d\'ordre.');
  };

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', paddingBottom: 80 }}>
      <div className="page-header">
        <button className="page-header-back" onClick={() => router.back()}><ChevronLeft size={24} /></button>
        <h1>Appels d&apos;Offres BTP</h1>
        <div style={{ width: 24 }} />
      </div>
      <div style={{ padding: 20 }}>
        <div style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)', borderRadius: 16, padding: 20, color: '#fff', marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <Gavel size={22} />
            <h2 style={{ fontSize: 16, fontWeight: 800 }}>Chantiers Disponibles</h2>
            <span style={{ background: '#FBBF24', color: '#111', padding: '2px 8px', borderRadius: 6, fontSize: 11, fontWeight: 800 }}>PREMIUM</span>
          </div>
          <p style={{ fontSize: 13, opacity: 0.85, lineHeight: 1.5 }}>
            Des entreprises et particuliers recherchent des artisans qualifiés pour leurs chantiers. Soumettez votre meilleure offre pour décrocher le contrat.
          </p>
        </div>
        {tenders.map(tender => (
          <div key={tender.id} className="card" style={{ padding: 16, marginBottom: 14, border: bidSent.includes(tender.id) ? '2px solid var(--success)' : '1px solid transparent' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
              <div>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 2 }}>{tender.buyerCompany}</p>
                <h4 style={{ fontSize: 17, fontWeight: 800 }}>{tender.product}</h4>
              </div>
              {bidSent.includes(tender.id) ? (
                <span style={{ background: '#D1FAE5', color: '#065F46', padding: '4px 10px', borderRadius: 8, fontSize: 12, fontWeight: 700 }}>✓ Offre envoyée</span>
              ) : (
                <span style={{ background: '#FEF3C7', color: '#92400E', padding: '4px 10px', borderRadius: 8, fontSize: 12, fontWeight: 700 }}>Ouvert</span>
              )}
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12, lineHeight: 1.5 }}>{tender.description}</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 12 }}>
              <div style={{ background: 'var(--bg)', padding: 8, borderRadius: 8, textAlign: 'center' }}>
                <p style={{ fontSize: 10, color: 'var(--text-light)' }}>Budget max</p>
                <p style={{ fontSize: 14, fontWeight: 800, color: 'var(--primary)' }}>{formatPrice(tender.maxBudget)}</p>
              </div>
              <div style={{ background: 'var(--bg)', padding: 8, borderRadius: 8, textAlign: 'center' }}>
                <p style={{ fontSize: 10, color: 'var(--text-light)' }}>Offres reçues</p>
                <p style={{ fontSize: 14, fontWeight: 800 }}>{tender.bidsCount}</p>
              </div>
              <div style={{ background: 'var(--bg)', padding: 8, borderRadius: 8, textAlign: 'center' }}>
                <p style={{ fontSize: 10, color: 'var(--text-light)' }}>Délai</p>
                <p style={{ fontSize: 14, fontWeight: 800 }}>{new Date(tender.deadline).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</p>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, color: 'var(--text-secondary)', marginBottom: 12 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={13} /> {tender.deliveryLocation}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><FileText size={13} /> Plans disponibles</span>
            </div>
            {!bidSent.includes(tender.id) && (
              <button onClick={() => setSelectedTender(tender)} className="btn btn-primary btn-block" style={{ background: '#7C3AED', borderColor: '#7C3AED' }}>
                <Send size={16} style={{ marginRight: 6 }} /> Soumettre mon offre
              </button>
            )}
          </div>
        ))}
      </div>
      {selectedTender && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', alignItems: 'flex-end' }}>
          <div style={{ background: 'var(--bg)', width: '100%', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: '24px 24px 40px', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h2 style={{ fontSize: 18, fontWeight: 700 }}>Soumissionner</h2>
              <button onClick={() => setSelectedTender(null)} style={{ background: 'var(--surface)', width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={20} /></button>
            </div>
            <div style={{ background: 'var(--surface)', padding: 12, borderRadius: 10, marginBottom: 20 }}>
              <p style={{ fontWeight: 700 }}>{selectedTender.product}</p>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{selectedTender.buyerCompany} — {selectedTender.deliveryLocation}</p>
            </div>
            <form onSubmit={e => { e.preventDefault(); handleBid(selectedTender.id); }} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, marginBottom: 4, display: 'block' }}>Montant proposé (FCFA)</label>
                  <input required type="number" placeholder={`Budget max: ${formatPrice(selectedTender.maxBudget)}`} style={{ width: '100%', padding: 12, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)' }} />
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, marginBottom: 4, display: 'block' }}>Délai d&apos;exécution</label>
                  <input required placeholder="Ex: 3 semaines" style={{ width: '100%', padding: 12, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)' }} />
                </div>
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, marginBottom: 4, display: 'block' }}>Nombre d&apos;ouvriers mobilisés</label>
                <input required type="number" placeholder="Ex: 4" style={{ width: '100%', padding: 12, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)' }} />
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, marginBottom: 4, display: 'block' }}>Commentaire / références chantier</label>
                <textarea placeholder="Décrivez votre expérience sur des chantiers similaires, vos assurances..." rows={3} style={{ width: '100%', padding: 12, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', resize: 'none' }} />
              </div>
              <button type="submit" className="btn btn-primary btn-block btn-lg" style={{ background: '#7C3AED', borderColor: '#7C3AED' }}>
                <Send size={18} style={{ marginRight: 6 }} /> Envoyer mon offre
              </button>
            </form>
          </div>
        </div>
      )}
      {toast && (
        <div style={{ position: 'fixed', bottom: 100, left: 20, right: 20, background: '#18181B', color: '#fff', padding: 16, borderRadius: 16, boxShadow: '0 10px 25px rgba(0,0,0,0.2)', zIndex: 1000, fontSize: 14, fontWeight: 600, textAlign: 'center' }}>{toast}</div>
      )}
    </div>
  );
}
