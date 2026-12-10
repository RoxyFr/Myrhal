import { launcherAccess } from '../config/site';

/**
 * État d'accès au launcher, pour le launcher : { mode: 'open' | 'beta' | 'closed', message }.
 * open = libre, beta = réservé aux bêta-testeurs (mot de passe demandé), closed = fermé.
 */
export const GET = () =>
  new Response(JSON.stringify({ mode: launcherAccess.mode, message: launcherAccess.mode === 'open' ? '' : launcherAccess.offMessage }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
