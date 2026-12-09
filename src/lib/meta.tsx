import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { api, type Category, type Neighborhood } from './api';

interface MetaState {
  loading: boolean;
  error: string | null;
  siteName: string;
  categories: Category[];
  neighborhoods: Neighborhood[];
  settings: Record<string, string>;
  categoryBySlug: (slug: string | null | undefined) => Category | undefined;
  neighborhoodBySlug: (slug: string | null | undefined) => Neighborhood | undefined;
  reload: () => void;
}

const MetaContext = createContext<MetaState | null>(null);

export function MetaProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState({
    loading: true,
    error: null as string | null,
    siteName: 'The EU Quarter',
    categories: [] as Category[],
    neighborhoods: [] as Neighborhood[],
    settings: {} as Record<string, string>,
  });
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    let cancelled = false;
    api
      .meta()
      .then((meta) => {
        if (cancelled) return;
        setState({
          loading: false,
          error: null,
          siteName: meta.site_name ?? 'The EU Quarter',
          categories: meta.categories ?? [],
          neighborhoods: meta.neighborhoods ?? [],
          settings: meta.settings ?? {},
        });
      })
      .catch((error: Error) => {
        if (cancelled) return;
        setState((s) => ({ ...s, loading: false, error: error.message }));
      });
    return () => { cancelled = true; };
  }, [nonce]);

  const value = useMemo<MetaState>(
    () => ({
      ...state,
      categoryBySlug: (slug) => state.categories.find((c) => c.slug === slug),
      neighborhoodBySlug: (slug) => state.neighborhoods.find((n) => n.slug === slug),
      reload: () => setNonce((n) => n + 1),
    }),
    [state],
  );

  return <MetaContext.Provider value={value}>{children}</MetaContext.Provider>;
}

export function useMeta(): MetaState {
  const context = useContext(MetaContext);
  if (!context) throw new Error('useMeta must be used inside MetaProvider');
  return context;
}
