import { useEffect } from 'react';

export function useDocumentTitle(pageTitle?: string) {
  useEffect(() => {
    const base = 'Production Engineering Learning Lab';
    document.title = pageTitle ? `${pageTitle} · ${base}` : base;
  }, [pageTitle]);
}
