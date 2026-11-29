import React, { useEffect } from 'react';
import { assetUrl, SITE_LINKS } from '../../utils/assets';

export interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}

function upsertMetaTag(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
): void {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export const SeoHead: React.FC<SeoHeadProps> = ({
  title,
  description,
  path,
  ogImage = 'img/logo_inaus.png',
}) => {
  useEffect(() => {
    const fullTitle = title.includes('INAUS Technologies')
      ? title
      : `${title} | INAUS Technologies`;

    const normalizedPath = path === '/' ? '' : `#${path.startsWith('/') ? path : `/${path}`}`;
    const canonicalUrl = `${SITE_LINKS.productionUrl}${normalizedPath}`;

    const resolvedAsset = assetUrl(ogImage);
    const absoluteOgImage =
      typeof window !== 'undefined' && window.location.origin.startsWith('http')
        ? new URL(resolvedAsset, window.location.origin).toString()
        : `${SITE_LINKS.productionUrl}${ogImage.replace(/^\/+/, '')}`;

    document.title = fullTitle;

    upsertCanonical(canonicalUrl);
    upsertMetaTag('meta[name="description"]', 'name', 'description', description);

    upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMetaTag('meta[property="og:image"]', 'property', 'og:image', absoluteOgImage);

    upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    upsertMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', absoluteOgImage);
  }, [title, description, path, ogImage]);

  return null;
};
