import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';

export default function PageMeta({ title, description }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title
      ? `${title} — ${SITE_CONFIG.brand.name}`
      : `${SITE_CONFIG.brand.name} — ${SITE_CONFIG.brand.tagline}`;
    document.title = fullTitle;

    const descText = description || SITE_CONFIG.brand.supportingMessage;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', descText);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', fullTitle);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', descText);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `${SITE_CONFIG.urls.canonicalBase}${pathname === '/' ? '/' : pathname}`);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [title, description, pathname]);

  return null;
}
