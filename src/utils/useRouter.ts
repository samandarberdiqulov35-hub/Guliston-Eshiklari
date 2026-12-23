import { useCallback, useEffect, useState } from 'react';
import { CategoryId, RoutePage } from '../types/catalog';

export interface ParsedRoute {
  page: RoutePage;
  slug?: string;
  categoryParam?: CategoryId | 'all';
}

export function parseHashRoute(hash: string): ParsedRoute {
  const cleaned = (hash || '#/').replace(/^#/, '');
  const [pathPart, queryPart] = cleaned.split('?');
  const path = pathPart || '/';
  const params = new URLSearchParams(queryPart ?? '');
  const rawCategory = params.get('category');
  const categoryParam: CategoryId | 'all' | undefined =
    rawCategory === 'classic' ||
    rawCategory === 'modern' ||
    rawCategory === 'emalit' ||
    rawCategory === 'special'
      ? rawCategory
      : rawCategory === 'all'
      ? 'all'
      : undefined;

  if (path === '/' || path === '') return { page: 'home' };
  if (path === '/catalog') return { page: 'catalog', categoryParam };
  if (path.startsWith('/product/')) {
    const slug = decodeURIComponent(path.replace('/product/', '').replace(/\/+$/, ''));
    return { page: 'product', slug };
  }
  if (path === '/cart') return { page: 'cart' };
  if (path === '/checkout') return { page: 'checkout' };
  if (path === '/about') return { page: 'about' };
  if (path === '/delivery') return { page: 'delivery' };
  if (path === '/contact') return { page: 'contact' };
  return { page: 'home' };
}

export function useHashRouter() {
  const [route, setRoute] = useState<ParsedRoute>(() =>
    parseHashRoute(typeof window !== 'undefined' ? window.location.hash : '#/')
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((path: string) => {
    const normalized = path.startsWith('#') ? path : `#${path}`;
    if (window.location.hash === normalized) {
      setRoute(parseHashRoute(normalized));
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    window.location.hash = normalized;
  }, []);

  return { route, navigate };
}
