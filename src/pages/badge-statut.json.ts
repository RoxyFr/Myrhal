// Badge « Statut » du README GitHub (shields.io endpoint) : suit le statut choisi dans Pages CMS.
import { site } from '../config/site';

const badges = {
  development: { message: 'En développement', color: '7a7a7a' },
  beta: { message: 'Bêta fermée', color: 'c9a45c' },
  open: { message: 'Serveur ouvert', color: '3f9b4f' },
  maintenance: { message: 'Maintenance', color: 'b5523f' },
};

export const GET = () =>
  new Response(JSON.stringify({ schemaVersion: 1, label: 'Statut', ...(badges[site.status] ?? badges.beta) }), {
    headers: { 'Content-Type': 'application/json' },
  });
