/**
 * Règlement. Contenu dans src/data/cms/reglement.json (modifiable via Pages CMS).
 */
import cms from './cms/reglement.json';

export const rulesIntro = cms.intro;
export const rulesUpdated = cms.updated;
export const sections = cms.sections as { id: string; title: string; note: string; rules: { title: string; text: string }[] }[];
export const sanctions = cms.sanctions;
