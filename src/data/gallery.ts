/**
 * Galerie.
 * Pour ajouter une capture : dépose-la dans public/images/gallery/
 * puis ajoute { src: 'images/gallery/mon-image.webp', title: '…', category: 'villes' }.
 * Tant que `src` vaut null, une illustration de remplacement est affichée.
 */
import type { Scene } from '../config/images';

export const categories = [
  { id: 'paysages', label: 'Paysages' },
  { id: 'villes', label: 'Villes' },
  { id: 'donjons', label: 'Donjons' },
  { id: 'creatures', label: 'Créatures et boss' },
  { id: 'equipements', label: 'Équipements' },
  { id: 'evenements', label: 'Événements' },
] as const;

export type GalleryCategory = (typeof categories)[number]['id'];

export interface GalleryItem {
  src: string | null;
  title: string;
  category: GalleryCategory;
  scene: Scene;
  ratio?: string;
}

const temp = (category: GalleryCategory, scene: Scene, title: string, ratio = '16 / 10'): GalleryItem => ({
  src: null, title, category, scene, ratio,
});

export const gallery: GalleryItem[] = [
  { src: 'images/gallery/carte.webp', title: 'Carte du monde de MYRHAL', category: 'paysages', scene: 'world', ratio: '1400 / 1007' },
  { src: 'images/gallery/montagnes.webp', title: 'Les montagnes', category: 'paysages', scene: 'landscape', ratio: '16 / 10' },
  { src: 'images/gallery/plage.webp', title: 'La plage', category: 'paysages', scene: 'landscape', ratio: '16 / 10' },
  { src: 'images/gallery/chateau-rouge.webp', title: 'Le Château rouge', category: 'villes', scene: 'city', ratio: '4 / 5' },
  { src: 'images/gallery/village-desert.webp', title: 'Le village du désert', category: 'villes', scene: 'city', ratio: '16 / 10' },
  { src: 'images/gallery/temple-cerisiers.webp', title: 'Le Temple des Cerisiers', category: 'villes', scene: 'city', ratio: '4 / 5' },
  { src: 'images/gallery/temple-grec.webp', title: 'Le Temple grec', category: 'villes', scene: 'city', ratio: '16 / 10' },
  { src: 'images/gallery/volcan.webp', title: 'Le Volcan', category: 'paysages', scene: 'landscape', ratio: '16 / 10' },
  { src: 'images/gallery/salle-forteresse.webp', title: 'Une salle de la Forteresse ensevelie', category: 'donjons', scene: 'dungeon', ratio: '16 / 10' },
  { src: 'images/gallery/capitaine.webp', title: 'Le Capitaine des bandits', category: 'creatures', scene: 'boss', ratio: '1000 / 1049' },
  { src: 'images/gallery/sorcier-arene.webp', title: 'Le Sorcier de braise', category: 'creatures', scene: 'boss', ratio: '4 / 5' },
  { src: 'images/gallery/doyen.webp', title: 'Le Doyen des géants', category: 'creatures', scene: 'boss', ratio: '1000 / 1049' },
  { src: 'images/gallery/bandits.webp', title: 'Les bandits de la Forteresse ensevelie', category: 'creatures', scene: 'monster', ratio: '16 / 9' },
  { src: 'images/gallery/equipements.webp', title: 'Armures et armes', category: 'equipements', scene: 'equipment', ratio: '16 / 10' },
];
