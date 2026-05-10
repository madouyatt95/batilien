'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { mockPosts } from '@/data/mock-posts';
import { Heart, MessageCircle, Send, Bookmark, MoreVertical, X, ArrowRight, MapPin } from 'lucide-react';
import BatiLienLogo from '@/components/ui/Logo';

export default function ClientFeedPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [activeStory, setActiveStory] = useState<number | null>(null);
  const [storyProgress, setStoryProgress] = useState(0);
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
  const [savedPosts, setSavedPosts] = useState<Set<string>>(new Set());

  const mockStories = [
    { id: 1, producer: 'Moussa Diagne', photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=900&fit=crop', caption: 'Dalle du 2ème étage coulée ce matin 🏗️', time: 'Il y a 2h', hasNew: true },
    { id: 2, producer: 'Ibou Fall', photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=900&fit=crop', caption: 'Rénovation plomberie complète terminée 🔧', time: 'Il y a 4h', hasNew: true },
    { id: 3, producer: 'Awa Ndiaye', photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=600&h=900&fit=crop', caption: 'Peinture décorative salon — Résultat final 🎨', time: 'Il y a 6h', hasNew: false },
    { id: 4, producer: 'Mamadou Sow', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=900&fit=crop', caption: 'Menuiserie bois sur mesure pour villa 🪚', time: 'Il y a 8h', hasNew: false },
  ];

  useEffect(() => {
    if (activeStory === null) return;
    setStoryProgress(0);
    const interval = setInterval(() => {
      setStoryProgress(prev => {
        if (prev >= 100) {
          const nextIndex = activeStory + 1;
          if (nextIndex < mockStories.length) setActiveStory(nextIndex);
          else setActiveStory(null);
          return 0;
        }
        return prev + 2;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [activeStory]);

  const toggleLike = (postId: string) => {
    setLikedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) newSet.delete(postId);
      else newSet.add(postId);
      return newSet;
    });
  };

  const toggleSave = (postId: string) => {
    setSavedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) newSet.delete(postId);
      else newSet.add(postId);
      return newSet;
    });
  };

  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh', paddingBottom: 80 }}>
      {/* ═══ HEADER ═══ */}
      <div style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 20px', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
        <BatiLienLogo size="md" />
        <div style={{ display: 'flex', gap: 16 }}>
          <button style={{ position: 'relative' }}>
            <Heart size={24} color="#1E3A5F" />
            <span style={{ position: 'absolute', top: -4, right: -4, width: 8, height: 8, background: '#EF4444', borderRadius: '50%' }} />
          </button>
          <button onClick={() => router.push('/client/messages')} style={{ position: 'relative' }}>
            <Send size={24} color="#1E3A5F" style={{ transform: 'rotate(-45deg)', marginTop: -4 }} />
            <span style={{ position: 'absolute', top: -6, right: -6, background: '#EF4444', color: '#fff', fontSize: 10, fontWeight: 800, padding: '2px 5px', borderRadius: 10 }}>2</span>
          </button>
        </div>
      </div>

      {/* ═══ STORIES ═══ */}
      <div style={{ background: '#fff', padding: '12px 0 8px', borderBottom: '1px solid rgba(0,0,0,0.05)', overflow: 'hidden' }}>
        <div style={{ display: 'flex', gap: 16, overflowX: 'auto', padding: '0 20px', scrollbarWidth: 'none' }}>
          {mockStories.map((story, i) => (
            <button key={story.id} onClick={() => setActiveStory(i)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, background: 'none', border: 'none', cursor: 'pointer', flexShrink: 0 }}>
              <div style={{ width: 70, height: 70, borderRadius: '50%', padding: 3, background: story.hasNew ? 'linear-gradient(45deg, #F59E0B, #EF4444, #8B5CF6)' : '#E2E8F0' }}>
                <img src={story.photo} alt={story.producer} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', border: '3px solid #fff' }} />
              </div>
              <span style={{ fontSize: 11, color: '#475569', fontWeight: 500, maxWidth: 70, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {story.producer.split(' ')[0]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ═══ FEED ═══ */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0, paddingTop: 16 }}>
        {mockPosts.map((post, index) => {
          const isLiked = likedPosts.has(post.id);
          const isSaved = savedPosts.has(post.id);
          
          return (
            <div key={post.id}>
              <div style={{ background: '#fff', borderTop: '1px solid rgba(0,0,0,0.05)', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                {/* Post Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => router.push(`/client/producteur/${post.artisanId}`)}>
                    <img src={post.artisanAvatar} alt={post.artisanName} style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }} />
                    <div>
                      <h3 style={{ fontSize: 14, fontWeight: 700, color: '#1E3A5F', display: 'flex', alignItems: 'center', gap: 4 }}>
                        {post.artisanName} <span style={{ color: '#3B82F6', fontSize: 14 }}>☑️</span>
                      </h3>
                      <p style={{ fontSize: 11, color: '#64748B' }}>{post.location}</p>
                    </div>
                  </div>
                  <button><MoreVertical size={20} color="#64748B" /></button>
                </div>

                {/* Media */}
                <div style={{ width: '100%', position: 'relative', background: '#000', display: 'flex', overflowX: 'auto', scrollSnapType: 'x mandatory', scrollbarWidth: 'none' }}>
                  {post.images.map((img, i) => (
                    <div key={i} style={{ minWidth: '100%', scrollSnapAlign: 'start', position: 'relative' }}>
                      <img src={img} alt="Post media" style={{ width: '100%', maxHeight: 500, objectFit: 'cover', display: 'block' }} />
                      {post.type === 'avant_apres' && (
                        <div style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(0,0,0,0.6)', color: '#fff', padding: '6px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700, backdropFilter: 'blur(4px)' }}>
                          {i === 0 ? 'Avant 🚧' : 'Après ✨'}
                        </div>
                      )}
                    </div>
                  ))}
                  {/* Image Dots Indicator */}
                  {post.images.length > 1 && (
                    <div style={{ position: 'absolute', bottom: 16, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 6 }}>
                      {post.images.map((_, i) => (
                        <div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: 'rgba(255,255,255,0.8)' }} />
                      ))}
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div style={{ padding: '12px 16px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: 16 }}>
                    <button onClick={() => toggleLike(post.id)}>
                      <Heart size={26} fill={isLiked ? '#EF4444' : 'none'} color={isLiked ? '#EF4444' : '#1E3A5F'} />
                    </button>
                    <button><MessageCircle size={26} color="#1E3A5F" /></button>
                    <button><Send size={26} color="#1E3A5F" style={{ transform: 'rotate(-45deg)', marginTop: -4 }} /></button>
                  </div>
                  <button onClick={() => toggleSave(post.id)}>
                    <Bookmark size={26} fill={isSaved ? '#1E3A5F' : 'none'} color="#1E3A5F" />
                  </button>
                </div>

                {/* Likes & Caption */}
                <div style={{ padding: '0 16px 16px' }}>
                  <p style={{ fontSize: 13, fontWeight: 700, color: '#1E3A5F', marginBottom: 6 }}>
                    {isLiked ? post.likes + 1 : post.likes} J'aime
                  </p>
                  <p style={{ fontSize: 14, color: '#1E3A5F', lineHeight: 1.5 }}>
                    <span style={{ fontWeight: 700, marginRight: 6 }}>{post.artisanName}</span>
                    {post.caption}
                  </p>
                  {post.tags.length > 0 && (
                    <p style={{ fontSize: 13, color: '#3B82F6', marginTop: 4 }}>
                      {post.tags.map(t => `#${t}`).join(' ')}
                    </p>
                  )}
                  <p style={{ fontSize: 13, color: '#64748B', marginTop: 6, cursor: 'pointer' }}>
                    Voir les {post.comments} commentaires
                  </p>
                  <p style={{ fontSize: 10, color: '#94A3B8', marginTop: 6, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                    {post.createdAt}
                  </p>

                  {/* Call to Action -> Devis */}
                  <button onClick={() => router.push(`/client/producteur/${post.artisanId}`)} style={{ width: '100%', marginTop: 12, padding: '12px', background: '#F1F5F9', borderRadius: 8, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, color: '#1E3A5F', fontWeight: 700, fontSize: 13, border: 'none' }}>
                    Voir le profil & Demander un devis <ArrowRight size={16} />
                  </button>
                </div>
              </div>

              {/* ═══ INTERSTITIELS (Reels, Recommandations) ═══ */}
              {index === 0 && (
                <div style={{ padding: '24px 0 16px', background: '#F8FAFC' }}>
                  <h3 style={{ fontSize: 16, fontWeight: 800, padding: '0 16px', marginBottom: 12, color: '#1E3A5F' }}>🎬 Reels Populaires</h3>
                  <div style={{ display: 'flex', gap: 12, overflowX: 'auto', padding: '0 16px', scrollbarWidth: 'none' }}>
                    {[
                      { img: 'https://images.unsplash.com/photo-1541888086225-eb106362d854?w=300&h=500&fit=crop', views: '12k', title: 'Astuce Plomberie' },
                      { img: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=300&h=500&fit=crop', views: '45k', title: 'Pose Carrelage Rapide' },
                      { img: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=300&h=500&fit=crop', views: '8k', title: 'Menuiserie sur mesure' },
                    ].map((reel, idx) => (
                      <div key={idx} onClick={() => router.push('/client/reels')} style={{ position: 'relative', width: 130, height: 230, borderRadius: 12, overflow: 'hidden', flexShrink: 0, cursor: 'pointer' }}>
                        <img src={reel.img} alt={reel.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }} />
                        <div style={{ position: 'absolute', bottom: 10, left: 10, color: '#fff' }}>
                          <p style={{ fontSize: 12, fontWeight: 700 }}>▶ {reel.views}</p>
                          <p style={{ fontSize: 11, opacity: 0.8 }}>{reel.title}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {index === 1 && (
                <div style={{ padding: '24px 0 16px', background: '#F8FAFC' }}>
                  <h3 style={{ fontSize: 16, fontWeight: 800, padding: '0 16px', marginBottom: 12, color: '#1E3A5F' }}>👷 Artisans Recommandés</h3>
                  <div style={{ display: 'flex', gap: 12, overflowX: 'auto', padding: '0 16px', scrollbarWidth: 'none' }}>
                    {[
                      { name: 'Ousmane Diallo', trade: 'Électricien', photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', id: 'artisan-2' },
                      { name: 'Mariama Sow', trade: 'Peintre', photo: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&h=100&fit=crop', id: 'artisan-4' },
                    ].map((art, idx) => (
                      <div key={idx} style={{ width: 140, background: '#fff', border: '1px solid rgba(0,0,0,0.05)', borderRadius: 12, padding: 16, flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                        <img src={art.photo} alt={art.name} style={{ width: 60, height: 60, borderRadius: '50%', objectFit: 'cover', marginBottom: 10 }} />
                        <p style={{ fontSize: 13, fontWeight: 700, color: '#1E3A5F' }}>{art.name}</p>
                        <p style={{ fontSize: 11, color: '#64748B', marginBottom: 12 }}>{art.trade}</p>
                        <button onClick={() => router.push(`/client/producteur/${art.id}`)} style={{ background: '#3B82F6', color: '#fff', fontSize: 12, fontWeight: 700, padding: '6px 16px', borderRadius: 20, border: 'none', width: '100%' }}>Suivre</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Spacer between posts if no interstitial */}
              {index > 1 && <div style={{ height: 16, background: '#F8FAFC' }} />}
            </div>
          );
        })}
      </div>

      {/* ═══ STORY VIEWER FULLSCREEN ═══ */}
      {activeStory !== null && (
        <div style={{ position: 'fixed', inset: 0, background: '#000', zIndex: 1000, display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '12px 16px', display: 'flex', gap: 4 }}>
            {mockStories.map((_, i) => (
              <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.3)', overflow: 'hidden' }}>
                <div style={{ height: '100%', borderRadius: 2, background: '#fff', width: i < activeStory ? '100%' : i === activeStory ? `${storyProgress}%` : '0%', transition: 'width 0.1s linear' }} />
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 16px' }}>
            <img src={mockStories[activeStory].photo} alt="" style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover', border: '2px solid #fff' }} />
            <div>
              <p style={{ color: '#fff', fontSize: 14, fontWeight: 700 }}>{mockStories[activeStory].producer}</p>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 11 }}>{mockStories[activeStory].time}</p>
            </div>
            <button onClick={(e) => { e.stopPropagation(); setActiveStory(null); }} style={{ marginLeft: 'auto', color: '#fff', background: 'none', border: 'none', padding: 8 }}>
              <X size={24} />
            </button>
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative' }}>
            <img src={mockStories[activeStory].image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div onClick={() => { if (activeStory > 0) { setActiveStory(activeStory - 1); setStoryProgress(0); } }} style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '35%', cursor: 'pointer' }} />
            <div onClick={() => { if (activeStory < mockStories.length - 1) { setActiveStory(activeStory + 1); setStoryProgress(0); } else { setActiveStory(null); } }} style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '35%', cursor: 'pointer' }} />
          </div>
          <div style={{ padding: '16px 20px 40px', background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}>
            <p style={{ color: '#fff', fontSize: 15, fontWeight: 600 }}>{mockStories[activeStory].caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
