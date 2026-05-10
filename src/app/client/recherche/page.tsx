'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Search, Filter, Play } from 'lucide-react';
import { mockPosts } from '@/data/mock-posts';

export default function ExplorerPage() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('Tous');

  const filters = ['Tous', 'Maçonnerie', 'Peinture', 'Plomberie', 'Électricité', 'Dakar', 'Dispo: Immédiate'];

  // Générer une grille dense (on mélange les mockPosts et on ajoute des placeholders)
  const gridItems = [
    { type: 'image', src: 'https://images.unsplash.com/photo-1541888086225-eb106362d854?w=500&h=500&fit=crop', rowSpan: 1 },
    { type: 'video', src: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500&h=1000&fit=crop', rowSpan: 2 }, // Grand format vertical
    { type: 'image', src: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=500&h=500&fit=crop', rowSpan: 1 },
    { type: 'image', src: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&h=500&fit=crop', rowSpan: 1 },
    { type: 'image', src: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=500&h=500&fit=crop', rowSpan: 1 },
    { type: 'video', src: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=500&h=1000&fit=crop', rowSpan: 2 },
    { type: 'image', src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=500&h=500&fit=crop', rowSpan: 1 },
    { type: 'image', src: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=500&h=500&fit=crop', rowSpan: 1 },
    { type: 'image', src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&h=500&fit=crop', rowSpan: 1 },
  ];

  return (
    <div style={{ background: '#fff', minHeight: '100vh', paddingBottom: 80 }}>
      {/* Header & Search */}
      <div style={{ position: 'sticky', top: 0, zIndex: 50, background: '#fff', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 20px 8px' }}>
          <button onClick={() => router.back()}><ChevronLeft size={24} color="#1E3A5F" /></button>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={18} color="#94A3B8" style={{ position: 'absolute', left: 12, top: 10 }} />
            <input 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher projets, artisans..." 
              style={{ width: '100%', background: '#F1F5F9', border: 'none', borderRadius: 12, padding: '10px 12px 10px 38px', fontSize: 14, color: '#1E3A5F', outline: 'none' }}
            />
          </div>
          <button><Filter size={22} color="#1E3A5F" /></button>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', padding: '0 20px 12px', scrollbarWidth: 'none' }}>
          {filters.map(f => (
            <button 
              key={f} 
              onClick={() => setActiveFilter(f)}
              style={{ padding: '6px 14px', borderRadius: 20, border: '1px solid', borderColor: activeFilter === f ? '#1E3A5F' : '#E2E8F0', background: activeFilter === f ? '#1E3A5F' : '#fff', color: activeFilter === f ? '#fff' : '#1E3A5F', fontSize: 13, fontWeight: 600, flexShrink: 0, transition: 'all 0.2s' }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Explorer Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2, padding: 2 }}>
        {gridItems.map((item, idx) => (
          <div key={idx} style={{ position: 'relative', gridRow: `span ${item.rowSpan}`, background: '#E2E8F0' }}>
            <img src={item.src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            {item.type === 'video' && (
              <div style={{ position: 'absolute', top: 8, right: 8 }}>
                <Play size={16} fill="#fff" color="#fff" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))' }} />
              </div>
            )}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.4), transparent)', opacity: 0, transition: 'opacity 0.2s', cursor: 'pointer' }} 
                 onMouseEnter={e => e.currentTarget.style.opacity = '1'} 
                 onMouseLeave={e => e.currentTarget.style.opacity = '0'}
            />
          </div>
        ))}
        {/* Répéter pour densifier */}
        {gridItems.map((item, idx) => (
          <div key={`dup-${idx}`} style={{ position: 'relative', gridRow: `span ${item.rowSpan}`, background: '#E2E8F0' }}>
            <img src={`${item.src}&sig=${idx}`} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            {item.type === 'video' && (
              <div style={{ position: 'absolute', top: 8, right: 8 }}>
                <Play size={16} fill="#fff" color="#fff" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))' }} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
