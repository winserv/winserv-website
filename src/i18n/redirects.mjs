// Retired URLs and where they now point (2026-12-08, the move to GitHub Pages). Pages has no
// server-side redirects, so scripts/redirect-stubs.mjs writes one small page per entry that
// sends the visitor on with a meta refresh and names the target as canonical. Each target's
// #fragment must be an id of the built page (tests/site.test.mjs).
const AI = '/solucoes.html#ia';
const WIFI = { 'pt-br': '/solucoes.html#wifi', en: '/en/solutions.html#wifi', es: '/es/soluciones.html#wifi' };

export const REDIRECTS = {
  // The AI Portal, archived 2026-09-28, a past project on the solutions pages since 2026-11-03.
  '/winserv-ai-portal.html': AI,
  '/winserv-ai-portal-tecnico.html': AI,
  '/winserv-ai-portal/winserv-ai-portal-facts.html': AI,
  // Winserv WiFi, archived 2026-12-08: its 18 pages, as they were published.
  ...Object.fromEntries([
    '/wifi/', '/wifi/requisitos.html', '/wifi/ajuda.html', '/wifi/entra-id-unifi.html',
    '/wifi/termos.html', '/wifi/privacidade.html', '/wifi/dpa.html',
  ].map((p) => [p, WIFI['pt-br']])),
  ...Object.fromEntries([
    '/en/wifi/', '/en/wifi/requirements.html', '/en/wifi/help.html', '/en/wifi/entra-id-unifi.html',
    '/en/wifi/terms.html', '/en/wifi/privacy.html', '/en/wifi/dpa.html',
  ].map((p) => [p, WIFI.en])),
  ...Object.fromEntries([
    '/es/wifi/', '/es/wifi/requisitos.html', '/es/wifi/ayuda.html', '/es/wifi/entra-id-unifi.html',
  ].map((p) => [p, WIFI.es])),
};

// The built file of each entry: a directory URL is served from its index.html.
export const stubFile = (path) => (path.endsWith('/') ? path.slice(1) + 'index.html' : path.slice(1));
