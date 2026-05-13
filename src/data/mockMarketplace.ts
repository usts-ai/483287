export type ProductCard = {
  id: string;
  title: string;
  priceLabel: string;
  tag: string;
  imageUrl: string;
  seller: string;
};

export const featuredProducts: ProductCard[] = [
  {
    id: 'p1',
    title: 'Air Jordan 1 High Chicago',
    priceLabel: '289 €',
    tag: 'Sneakers',
    imageUrl:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    seller: 'Vendeur vérifié',
  },
  {
    id: 'p2',
    title: 'Blouson denim vintage 90s',
    priceLabel: '64 €',
    tag: 'Vêtements',
    imageUrl:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80',
    seller: 'Boutique Atelier',
  },
  {
    id: 'p3',
    title: 'Sac cuir structure minimaliste',
    priceLabel: '112 €',
    tag: 'Accessoires',
    imageUrl:
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
    seller: 'Studio Cuir',
  },
  {
    id: 'p4',
    title: 'New Balance 550 blanc cassé',
    priceLabel: '98 €',
    tag: 'Sneakers',
    imageUrl:
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=80',
    seller: 'SneakLab',
  },
  {
    id: 'p5',
    title: 'Montre chronographe sport',
    priceLabel: '145 €',
    tag: 'Accessoires',
    imageUrl:
      'https://images.unsplash.com/photo-1522312346375-d1a52e2a99d3?auto=format&fit=crop&w=900&q=80',
    seller: 'Horizon Time',
  },
  {
    id: 'p6',
    title: 'Hoodie oversize coton bio',
    priceLabel: '52 €',
    tag: 'Vêtements',
    imageUrl:
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80',
    seller: 'Circular Threads',
  },
];

export const categories = [
  { label: 'Sneakers', count: '12k+' },
  { label: 'Streetwear', count: '8k+' },
  { label: 'Accessoires', count: '5k+' },
  { label: 'Luxe accessible', count: '2k+' },
];

export const recommendationScores = [
  { label: 'Style proche', value: 92 },
  { label: 'Taille fréquente', value: 78 },
  { label: 'Prix cible', value: 85 },
  { label: 'Marques suivies', value: 70 },
];

export const recommendationModes = [
  {
    id: 'style',
    title: 'Affinité style',
    description:
      'Croise vos likes, historique et tendances locales pour proposer des pièces qui collent à votre univers.',
  },
  {
    id: 'size',
    title: 'Fit intelligent',
    description:
      'Priorise les annonces compatibles avec vos gabarits enregistrés et les retours des acheteurs.',
  },
  {
    id: 'trust',
    title: 'Confiance renforcée',
    description:
      'Met en avant les profils vérifiés et les transactions fluides pour réduire les frictions.',
  },
] as const;
