/**
 * Galerie.
 * Pour ajouter une capture : dépose-la dans public/images/gallery/
 * puis ajoute { src: 'images/gallery/mon-image.webp', title: '…', category: 'villes' }.
 * Tant que `src` vaut null, une illustration de remplacement est affichée.
 */
import type { Scene } from '../config/images';
import cms from './cms/galerie.json';
import { img } from './cms/clean';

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

export const gallery: GalleryItem[] = cms.items.map((i) => ({
  ...i, src: img(i.src), category: i.category as GalleryCategory, scene: i.scene as Scene,
}));
