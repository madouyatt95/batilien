'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Heart, MessageCircle, Star, ShieldCheck } from 'lucide-react';

const mockActivities = [
  { id: 1, type: 'like', text: "L'artisan Ba BTP a répondu à votre commentaire.", time: 'Il y a 2h', icon: <MessageCircle size={16} fill="#3B82F6" color="#3B82F6" />, read: false },
  { id: 2, type: 'follow', text: "Diallo Électricité a publié un nouveau Reel.", time: 'Il y a 4h', icon: <Star size={16} fill="#F59E0B" color="#F59E0B" />, read: false },
  { id: 3, type: 'quote', text: "Votre devis pour 'Rénovation' a été accepté !", time: 'Hier', icon: <ShieldCheck size={16} fill="#22C55E" color="#22C55E" />, read: true },
  { id: 4, type: 'like', text: "Sow Déco a ajouté de nouvelles photos de réalisation.", time: 'Hier', icon: <Heart size={16} fill="#EF4444" color="#EF4444" />, read: true },
];

export default function ActivitePage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'notifs' | 'enregistrements'>('notifs');

  return (
    <div style={{ background: '#fff', minHeight: '100vh', paddingBottom: 80 }}>
      {/* Header */}
      <div style={{ position: 'sticky', top: 0, zIndex: 50, background: '#fff', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 20px' }}>
          <button onClick={() => router.back()}><ChevronLeft size={24} color="#1E3A5F" /></button>
          <h1 style={{ fontSize: 18, fontWeight: 800, color: '#1E3A5F', flex: 1 }}>Activité</h1>
        </div>
        
        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
          <button 
            onClick={() => setActiveTab('notifs')}
            style={{ flex: 1, padding: '12px 0', fontSize: 14, fontWeight: 700, color: activeTab === 'notifs' ? '#1E3A5F' : '#94A3B8', borderBottom: activeTab === 'notifs' ? '2px solid #1E3A5F' : '2px solid transparent' }}
          >
            Notifications
          </button>
          <button 
            onClick={() => setActiveTab('enregistrements')}
            style={{ flex: 1, padding: '12px 0', fontSize: 14, fontWeight: 700, color: activeTab === 'enregistrements' ? '#1E3A5F' : '#94A3B8', borderBottom: activeTab === 'enregistrements' ? '2px solid #1E3A5F' : '2px solid transparent' }}
          >
            Sauvegardés
          </button>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '0 20px' }}>
        {activeTab === 'notifs' && (
          <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h2 style={{ fontSize: 15, fontWeight: 700, color: '#1E3A5F' }}>Cette semaine</h2>
            {mockActivities.map(act => (
              <div key={act.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px', background: act.read ? '#fff' : '#F1F5F9', borderRadius: 12, border: '1px solid rgba(0,0,0,0.05)' }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                  {act.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 14, color: '#1E3A5F', lineHeight: 1.4 }}>{act.text}</p>
                  <p style={{ fontSize: 11, color: '#94A3B8', marginTop: 4 }}>{act.time}</p>
                </div>
                {!act.read && <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#3B82F6' }} />}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'enregistrements' && (
          <div style={{ marginTop: 24, textAlign: 'center', color: '#64748B' }}>
            <Heart size={48} style={{ margin: '0 auto 16px', opacity: 0.2 }} />
            <p style={{ fontSize: 16, fontWeight: 700, color: '#1E3A5F', marginBottom: 8 }}>Rien de sauvegardé</p>
            <p style={{ fontSize: 14 }}>Explorez l'application pour enregistrer des chantiers ou des reels inspirants.</p>
            <button onClick={() => router.push('/client/recherche')} style={{ marginTop: 20, background: '#1E3A5F', color: '#fff', padding: '10px 24px', borderRadius: 8, fontWeight: 700, border: 'none' }}>
              Explorer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
