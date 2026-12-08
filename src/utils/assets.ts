export function assetUrl(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}

const rawAcademyUrl =
  (import.meta.env.VITE_ACADEMY_URL || 'http://localhost:8000').trim().replace(/\/+$/, '');

export const SITE_LINKS = {
  formspree: 'https://formspree.io/f/xnjwdbjp',
  email: 'miguelaud.inf@gmail.com',
  whatsappChile: '56926244266',
  whatsappBolivia: '59167076448',
  linkedin: 'https://www.linkedin.com/in/miguel-jorge-auditor-ti',
  github: 'https://github.com/Miguel-Audit-IT',
  facebook: 'https://www.facebook.com/share/14Up2mfVqqa/',
  productionUrl: 'https://miguel-audit-it.github.io/inaus-web/',
  academyUrl: rawAcademyUrl,
} as const;

export function academyUrl(path = ''): string {
  const cleanPath = path.replace(/^\/+/, '');
  return cleanPath ? `${SITE_LINKS.academyUrl}/${cleanPath}` : SITE_LINKS.academyUrl;
}

export function buildWhatsAppUrl(node: 'CL' | 'BO', message: string): string {
  const phone = node === 'CL' ? SITE_LINKS.whatsappChile : SITE_LINKS.whatsappBolivia;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
