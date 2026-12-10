import type { CollectionEntry } from 'astro:content';
import { isoDate } from './url';

/** Date du jour (heure de Paris) au moment du build, ex. 2026-12-10. */
export const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' });

/** Actu visible sur le site : pas en brouillon et date atteinte (une date future = publication programmée). */
export const isPublished = ({ data }: CollectionEntry<'news'>) => !data.draft && isoDate(data.date) <= today;
