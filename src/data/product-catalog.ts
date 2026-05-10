// Catalogue de référence BTP pour suggestions et autocomplétion
export const catalogCategories = [
  'Ciment & Béton', 'Fer & Métaux', 'Plomberie', 'Électricité',
  'Peinture & Finition', 'Carrelage & Revêtement', 'Menuiserie & Bois',
  'Quincaillerie', 'Outillage', 'BâtiShare (Location)', 'Prestations & Services'
];

export const productCatalog = [
  // Ciment & Béton
  { name: 'Ciment CEM II Sococim 50kg', category: 'Ciment & Béton', unit: 'Sac' },
  { name: 'Ciment CEM I Dangote 50kg', category: 'Ciment & Béton', unit: 'Sac' },
  { name: 'Sable de rivière 0/4mm', category: 'Ciment & Béton', unit: 'm³' },
  { name: 'Gravier concassé 15/25', category: 'Ciment & Béton', unit: 'm³' },
  { name: 'Gravier concassé 5/15', category: 'Ciment & Béton', unit: 'm³' },
  { name: 'Béton prêt à l\'emploi B25', category: 'Ciment & Béton', unit: 'm³' },
  { name: 'Parpaing creux 20x20x50', category: 'Ciment & Béton', unit: 'Unité' },
  { name: 'Hourdis 16x20x53', category: 'Ciment & Béton', unit: 'Unité' },

  // Fer & Métaux
  { name: 'Fer à béton Ø8mm barre 12m', category: 'Fer & Métaux', unit: 'Barre' },
  { name: 'Fer à béton Ø10mm barre 12m', category: 'Fer & Métaux', unit: 'Barre' },
  { name: 'Fer à béton Ø12mm barre 12m', category: 'Fer & Métaux', unit: 'Barre' },
  { name: 'Fer à béton Ø14mm barre 12m', category: 'Fer & Métaux', unit: 'Barre' },
  { name: 'Treillis soudé ST25C', category: 'Fer & Métaux', unit: 'Panneau' },
  { name: 'Fil de fer recuit', category: 'Fer & Métaux', unit: 'Rouleau' },
  { name: 'Tôle ondulée galvanisée', category: 'Fer & Métaux', unit: 'Feuille' },

  // Plomberie
  { name: 'Tuyau PVC Ø63mm barre 4m', category: 'Plomberie', unit: 'Barre' },
  { name: 'Tuyau PVC Ø100mm barre 4m', category: 'Plomberie', unit: 'Barre' },
  { name: 'Tuyau PVC Ø110mm barre 4m', category: 'Plomberie', unit: 'Barre' },
  { name: 'Coude PVC 90° Ø100', category: 'Plomberie', unit: 'Unité' },
  { name: 'Robinet mitigeur cuisine', category: 'Plomberie', unit: 'Unité' },
  { name: 'WC complet avec réservoir', category: 'Plomberie', unit: 'Unité' },
  { name: 'Lavabo avec colonne', category: 'Plomberie', unit: 'Unité' },

  // Électricité
  { name: 'Câble H07V-U 1.5mm² 100m', category: 'Électricité', unit: 'Rouleau' },
  { name: 'Câble H07V-U 2.5mm² 100m', category: 'Électricité', unit: 'Rouleau' },
  { name: 'Câble H07V-U 6mm² 100m', category: 'Électricité', unit: 'Rouleau' },
  { name: 'Disjoncteur Schneider 16A', category: 'Électricité', unit: 'Unité' },
  { name: 'Disjoncteur Schneider 32A', category: 'Électricité', unit: 'Unité' },
  { name: 'Tableau électrique 13 modules', category: 'Électricité', unit: 'Unité' },
  { name: 'Interrupteur va-et-vient Legrand', category: 'Électricité', unit: 'Unité' },

  // Peinture & Finition
  { name: 'Peinture Batimat Blanc Satin 20L', category: 'Peinture & Finition', unit: 'Seau' },
  { name: 'Peinture Batimat Blanc Mat 20L', category: 'Peinture & Finition', unit: 'Seau' },
  { name: 'Enduit de lissage 25kg', category: 'Peinture & Finition', unit: 'Sac' },
  { name: 'Sous-couche universelle 10L', category: 'Peinture & Finition', unit: 'Pot' },
  { name: 'Rouleau peinture anti-goutte', category: 'Peinture & Finition', unit: 'Unité' },

  // Carrelage & Revêtement
  { name: 'Carrelage grès cérame 60x60 gris', category: 'Carrelage & Revêtement', unit: 'm²' },
  { name: 'Carrelage grès cérame 40x40 beige', category: 'Carrelage & Revêtement', unit: 'm²' },
  { name: 'Colle à carrelage Weber 25kg', category: 'Carrelage & Revêtement', unit: 'Sac' },
  { name: 'Joint de carrelage gris 5kg', category: 'Carrelage & Revêtement', unit: 'Sac' },
  { name: 'Croisillons 3mm (sachet 200)', category: 'Carrelage & Revêtement', unit: 'Sachet' },

  // Menuiserie
  { name: 'Porte intérieure bois massif', category: 'Menuiserie & Bois', unit: 'Unité' },
  { name: 'Porte métallique sécurité', category: 'Menuiserie & Bois', unit: 'Unité' },
  { name: 'Fenêtre aluminium coulissante', category: 'Menuiserie & Bois', unit: 'Unité' },
  { name: 'Contreplaqué okoumé 15mm', category: 'Menuiserie & Bois', unit: 'Panneau' },
  { name: 'Chevron sapin 63x75 4m', category: 'Menuiserie & Bois', unit: 'Unité' },

  // BâtiShare (Location)
  { name: 'Bétonnière électrique 160L', category: 'BâtiShare (Location)', unit: 'Jour' },
  { name: 'Échafaudage roulant acier 3m', category: 'BâtiShare (Location)', unit: 'Jour' },
  { name: 'Perceuse visseuse professionnelle', category: 'BâtiShare (Location)', unit: 'Jour' },
  { name: 'Ponceuse girafe', category: 'BâtiShare (Location)', unit: 'Jour' },
  { name: 'Mini-pelle 1.5t', category: 'BâtiShare (Location)', unit: 'Jour' },
  { name: 'Camion benne 3.5t', category: 'BâtiShare (Location)', unit: 'Jour' },
  { name: 'Laser de chantier rotatif', category: 'BâtiShare (Location)', unit: 'Jour' },
  { name: 'Groupe électrogène 3000W', category: 'BâtiShare (Location)', unit: 'Jour' },
  { name: 'Compresseur 50L', category: 'BâtiShare (Location)', unit: 'Jour' },
  { name: 'Carotteuse diamant', category: 'BâtiShare (Location)', unit: 'Jour' },

  // Prestations & Services
  { name: 'Rénovation Salle de Bain Complète', category: 'Prestations & Services', unit: 'Forfait' },
  { name: 'Peinture Appartement Complet', category: 'Prestations & Services', unit: 'Forfait' },
  { name: 'Pose de Carrelage (au m²)', category: 'Prestations & Services', unit: 'm²' },
  { name: 'Dépannage Plomberie Urgence', category: 'Prestations & Services', unit: 'Forfait' },
  { name: 'Installation Électrique Standard', category: 'Prestations & Services', unit: 'Forfait' },
  { name: 'Travaux de Toiture / Étanchéité', category: 'Prestations & Services', unit: 'Forfait' },
];

// Spécialisations métier BTP
export const metiers = [
  'Maçonnerie',
  'Gros Œuvre',
  'Plomberie',
  'Électricité',
  'Peinture',
  'Décoration',
  'Carrelage',
  'Menuiserie Bois',
  'Menuiserie Aluminium',
  'Charpente',
  'Toiture',
  'Ferronnerie',
  'Climatisation',
  'Étanchéité',
  'Revêtement Sol',
  'Vente Matériaux',
];
