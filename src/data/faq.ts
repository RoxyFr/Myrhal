/**
 * FAQ. Les réponses reprennent les informations officielles publiées sur Discord.
 * Ajoute une question : { q: '…', a: '…' } dans la bonne catégorie.
 * Le texte de `a` accepte du HTML simple (<a>, <strong>).
 */

import cms from './cms/faq.json';

export const faq = cms.categories;
