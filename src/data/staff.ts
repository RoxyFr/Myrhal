/**
 * Équipe MYRHAL.
 * Hiérarchie officielle (Discord) : Fondateur › Co-Fondateur › Administrateur ›
 * Responsable › Modérateur › Helper › Développeur.
 *
 * Pour ajouter un membre : remplis un objet dans `members`.
 *  - avatar : 'images/staff/pseudo.png'  OU  null → tête Minecraft auto
 *    si `minecraftName` est renseigné, sinon avatar de remplacement.
 *  - placeholder: true → la carte est marquée « Emplacement temporaire ».
 */

import cms from './cms/equipe.json';
import { img, str } from './cms/clean';

export const roles = [
  { id: 'fondateur', label: 'Fondateur', color: '#E9C77B' },
  { id: 'co-fondateur', label: 'Co-Fondateur', color: '#E3B866' },
  { id: 'administrateur', label: 'Administrateur', color: '#D98B6A' },
  { id: 'responsable', label: 'Responsable', color: '#C9A15A' },
  { id: 'moderateur', label: 'Modérateur', color: '#8FB8C9' },
  { id: 'helper', label: 'Helper', color: '#9FC7A4' },
  { id: 'developpeur', label: 'Développeur', color: '#B7A2D8' },
  { id: 'assistant-ia', label: 'Assistant IA', color: '#E0A07E' },
] as const;

export type RoleId = (typeof roles)[number]['id'];

export interface StaffMember {
  name: string;
  role: RoleId;
  description: string;
  avatar: string | null;
  minecraftName?: string;
  placeholder?: boolean;
}

export const members: StaffMember[] = cms.members.map((m) => ({
  name: m.name,
  role: m.role as RoleId,
  description: m.description,
  avatar: img(m.avatar),
  minecraftName: str(m.minecraftName) ?? undefined,
  placeholder: m.placeholder || undefined,
}));

/** Recrutement (source : annonce officielle du 25/11/2026). */
export const recruitment = cms.recruitment;
