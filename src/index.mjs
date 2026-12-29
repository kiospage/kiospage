export const DEFAULT_BASE_URL = 'https://kiospage.com';

export const DEMO_HUBS = Object.freeze({
  billing: '/demo-billing',
  kedai: '/demo-kedai',
  travel: '/demo-travel',
  jastip: '/demo-jastip',
  rental: '/demo-rental',
  toko: '/demo-toko',
});

function normalizeBaseUrl(baseUrl) {
  return String(baseUrl || DEFAULT_BASE_URL).trim().replace(/\/+$/, '');
}

export function getDemoUrl(slug, baseUrl = DEFAULT_BASE_URL) {
  const key = String(slug || '').trim().toLowerCase();
  const path = DEMO_HUBS[key];
  if (!path) {
    throw new Error(`Unknown KiosPage demo slug: "${slug}". Valid slugs: ${Object.keys(DEMO_HUBS).join(', ')}`);
  }
  return `${normalizeBaseUrl(baseUrl)}${path}`;
}

export function buildSubdomainUrl(name, domain = 'kiospage.com') {
  const label = String(name || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (!label) {
    throw new Error('Subdomain name must contain at least one letter or digit.');
  }
  const cleanDomain = String(domain || 'kiospage.com')
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/\/.*$/, '');
  return `https://${label}.${cleanDomain}/`;
}

export async function fetchCatalog({ baseUrl = DEFAULT_BASE_URL, fetchImpl = globalThis.fetch } = {}) {
  if (typeof fetchImpl !== 'function') {
    throw new Error('No fetch implementation available. Use Node.js >= 18 or pass fetchImpl.');
  }
  const url = `${normalizeBaseUrl(baseUrl)}/api/public/catalog`;
  const res = await fetchImpl(url, {
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) {
    throw new Error(`KiosPage catalog request failed with HTTP ${res.status}`);
  }
  return res.json();
}

export async function listPackages(options = {}) {
  const catalog = await fetchCatalog(options);
  return Array.isArray(catalog?.packages) ? catalog.packages : [];
}
