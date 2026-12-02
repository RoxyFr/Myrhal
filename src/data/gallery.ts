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
  temp('paysages', 'landscape', 'Image d’un paysage'),
  temp('villes', 'city', 'Capture d’écran d’une ville', '4 / 5'),
  temp('donjons', 'dungeon', 'Capture d’écran d’un donjon'),
  temp('creatures', 'boss', 'Illustration d’un boss', '4 / 5'),
  temp('paysages', 'world', 'Vue panoramique du monde'),
  temp('equipements', 'equipment', 'Image d’un équipement légendaire', '1 / 1'),
  temp('creatures', 'monster', 'Image d’un monstre moddé', '1 / 1'),
  temp('evenements', 'event', 'Capture d’écran d’un événement'),
  temp('villes', 'npc', 'Illustration d’un PNJ', '4 / 5'),
  temp('donjons', 'dungeon', 'Salle d’un donjon', '4 / 5'),
  temp('paysages', 'landscape', 'Paysage au crépuscule'),
  temp('evenements', 'guild', 'Rassemblement de guilde'),
];
