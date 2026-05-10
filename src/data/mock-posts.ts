import { Post } from '@/types';

export const mockPosts: Post[] = [
  {
    id: 'post-1',
    artisanId: 'artisan-1',
    artisanName: 'Moussa Diagne',
    artisanAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop',
    type: 'chantier',
    images: ['https://images.unsplash.com/photo-1541888086225-eb106362d854?w=800&h=1000&fit=crop'],
    caption: 'Dalle du 2ème étage coulée avec succès aujourd\'hui aux Almadies. Merci à toute l\'équipe pour le travail acharné ! 💪🏽🏗️ #GrosOeuvre #ConstructionDakar #BatiLien',
    likes: 124,
    comments: 18,
    location: 'Dakar, Almadies',
    tags: ['GrosOeuvre', 'ConstructionDakar'],
    createdAt: 'Il y a 2h',
  },
  {
    id: 'post-2',
    artisanId: 'artisan-2',
    artisanName: 'Ibou Fall',
    artisanAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
    type: 'avant_apres',
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&h=1000&fit=crop', // Avant (vieille salle de bain)
      'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&h=1000&fit=crop'  // Après (neuve)
    ],
    caption: 'Rénovation complète d\'une salle de bain à Thiès. Plomberie refaite à neuf, pose de douche à l\'italienne et carrelage effet marbre. Qu\'en pensez-vous ? ✨🚿',
    likes: 342,
    comments: 56,
    location: 'Thiès',
    tags: ['Renovation', 'Plomberie', 'Carrelage'],
    createdAt: 'Il y a 5h',
  },
  {
    id: 'post-3',
    artisanId: 'artisan-4',
    artisanName: 'Mariama Sow',
    artisanAvatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop',
    type: 'realisation',
    images: ['https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&h=1000&fit=crop'],
    caption: 'Détail des finitions sur notre dernier chantier de peinture décorative. Un mur d\'accent texturé pour donner du caractère au salon. 🎨🖌️',
    likes: 89,
    comments: 5,
    location: 'Ziguinchor',
    tags: ['Peinture', 'DecoInterieur'],
    createdAt: 'Il y a 1 jour',
  },
  {
    id: 'post-4',
    artisanId: 'artisan-3',
    artisanName: 'Alpha Ndiaye',
    artisanAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop',
    type: 'conseil',
    images: ['https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&h=1000&fit=crop'],
    caption: '💡 Conseil du pro : Comment bien choisir son sable pour le crépissage ? Toujours privilégier un sable fin de dune lavé pour éviter les fissures de retrait. Le sable de carrière est parfait pour le gros béton !',
    likes: 215,
    comments: 42,
    location: 'Dakar',
    tags: ['ConseilPro', 'Materiaux'],
    createdAt: 'Il y a 2 jours',
  }
];
