/**
 * Contenu du jeu MYRHAL, repris du mod officiel « MMORPG Core » (OrroDator).
 * Volontairement SANS chiffres d'équilibrage (PV, dégâts, probabilités).
 * Contenu dans src/data/cms/jeu.json (modifiable via Pages CMS).
 */
import cms from './cms/jeu.json';
import type { images } from '../config/images';

type ImageKey = keyof typeof images;
type Spell = { name: string; text: string };
export type Weapon = {
  id: string; name: string; icon: string; role: string; special: string; spells: Spell[];
  variant?: { name: string; special: string; spells: Spell[] } | null;
};

export const weapons = cms.weapons.map((w) => ({ ...w, variant: w.variant?.name ? w.variant : undefined })) as Weapon[];
export const armorFamilies = cms.armorFamilies;
export const progression = cms.progression;
export const dungeons = cms.dungeons as ((typeof cms.dungeons)[number] & { imageKey: ImageKey })[];
export const dungeonRules = cms.dungeonRules;
export const bosses = cms.bosses as ((typeof cms.bosses)[number] & { imageKey: ImageKey })[];
export const creatures = cms.creatures as ((typeof cms.creatures)[number] & { imageKey: ImageKey })[];
export const mounts = cms.mounts;
export const professions = cms.professions;
export const economy = cms.economy;
export const places = cms.places;
