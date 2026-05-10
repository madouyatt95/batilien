'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Heart, MessageCircle, Share2, MoreVertical, Plus } from 'lucide-react';

const mockReels = [
  {
    id: 'reel-1',
    artisan: 'Ba BTP',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    description: 'Coulage de la dalle du 3ème étage, équipe au top ! 💪🏽🏗️ #Dakar #Construction',
    videoUrl: 'https://images.unsplash.com/photo-1541888086225-eb106362d854?w=500&h=1000&fit=crop', // Using tall image to simulate video cover
    likes: 1245,
    comments: 89,
    shares: 12,
  },
  {
    id: 'reel-2',
    artisan: 'Diallo Électricité',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    description: 'Installation tableau électrique norme NF C 15-100. Sécurité avant tout ⚡',
    videoUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500&h=1000&fit=crop',
    likes: 856,
    comments: 34,
    shares: 5,
  },
  {
    id: 'reel-3',
    artisan: 'Sow Déco',
    avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&h=100&fit=crop',
    description: 'Avant / Après : Peinture décorative murale effet sable. Vous aimez ? 🎨✨',
    videoUrl: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=500&h=1000&fit=crop',
    likes: 3420,
    comments: 215,
    shares: 48,
  }
];

export default function ReelsPage() {
  const router = useRouter();
  const [likedReels, setLikedReels] = useState<Set<string>>(new Set());

  const toggleLike = (id: string) => {
    setLikedReels(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return newSet;
    });
  };

  return (
    <div style={{ background: '#000', height: '100vh', width: '100vw', overflowY: 'scroll', scrollSnapType: 'y mandatory', scrollbarWidth: 'none' }}>
      
      {/* Absolute Header (Reels title) */}
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, padding: '20px', zIndex: 50, display: 'flex', justifyContent: 'space-between', background: 'linear-gradient(to bottom, rgba(0,0,0,0.5), transparent)' }}>
        <h1 style={{ color: '#fff', fontSize: 20, fontWeight: 800 }}>Reels</h1>
      </div>

      {mockReels.map((reel) => {
        const isLiked = likedReels.has(reel.id);
        
        return (
          <div key={reel.id} style={{ height: '100vh', width: '100vw', scrollSnapAlign: 'start', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            
            {/* The "Video" (Using img for mockup) */}
            <img src={reel.videoUrl} alt={reel.description} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            
            {/* Gradient Overlay for text readability */}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 40%)' }} />

            {/* Right Side Actions */}
            <div style={{ position: 'absolute', right: 16, bottom: 100, display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'center', zIndex: 10 }}>
              
              <button onClick={() => toggleLike(reel.id)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, background: 'none', border: 'none', color: '#fff' }}>
                <Heart size={32} fill={isLiked ? '#EF4444' : 'none'} color={isLiked ? '#EF4444' : '#fff'} style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }} />
                <span style={{ fontSize: 13, fontWeight: 600, textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>{isLiked ? reel.likes + 1 : reel.likes}</span>
              </button>

              <button style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, background: 'none', border: 'none', color: '#fff' }}>
                <MessageCircle size={32} color="#fff" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }} />
                <span style={{ fontSize: 13, fontWeight: 600, textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>{reel.comments}</span>
              </button>

              <button style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, background: 'none', border: 'none', color: '#fff' }}>
                <Share2 size={32} color="#fff" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }} />
                <span style={{ fontSize: 13, fontWeight: 600, textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>{reel.shares}</span>
              </button>

              <button style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, background: 'none', border: 'none', color: '#fff' }}>
                <MoreVertical size={28} color="#fff" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }} />
              </button>
            </div>

            {/* Bottom Left Info */}
            <div style={{ position: 'absolute', bottom: 80, left: 16, right: 80, zIndex: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div style={{ position: 'relative' }}>
                  <img src={reel.avatar} alt={reel.artisan} style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover', border: '2px solid #fff' }} />
                  <div style={{ position: 'absolute', bottom: -4, left: 14, background: '#3B82F6', borderRadius: '50%', width: 16, height: 16, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Plus size={12} color="#fff" strokeWidth={4} />
                  </div>
                </div>
                <h3 style={{ color: '#fff', fontSize: 15, fontWeight: 700, textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>{reel.artisan}</h3>
                <button style={{ background: 'transparent', border: '1px solid #fff', color: '#fff', padding: '4px 12px', borderRadius: 8, fontSize: 12, fontWeight: 700, marginLeft: 6 }}>
                  Suivre
                </button>
              </div>
              <p style={{ color: '#fff', fontSize: 14, lineHeight: 1.4, textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>
                {reel.description}
              </p>
            </div>

          </div>
        );
      })}
    </div>
  );
}
