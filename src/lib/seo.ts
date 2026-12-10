import { useEffect } from 'react';

/*
 * Per-page title and meta description.
 *
 * The app is a client-side SPA, so this is the only place a title is set.
 * index.html carries the site default; every page overrides it on mount and
 * the previous value is not restored because navigation always sets its own.
 */

const SITE = 'The EU Quarter';

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function useSeo({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  /** Absolute path, used for the canonical link. */
  path?: string;
}) {
  useEffect(() => {
    const full = title.includes(SITE) ? title : `${title} · ${SITE}`;
    document.title = full;
    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', full);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);

    if (!path) return;
    const href = `https://euquarter.eu${path}`;
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = href;
    setMeta('meta[property="og:url"]', 'property', 'og:url', href);
  }, [title, description, path]);
}

/** Inject a JSON-LD block for the lifetime of the page. */
export function useJsonLd(id: string, data: unknown) {
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    script.text = JSON.stringify(data);
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, [id, data]);
}
