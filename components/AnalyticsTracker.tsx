'use client';
import { useEffect } from 'react';

export default function AnalyticsTracker() {
  useEffect(() => {
    new PerformanceObserver((entryList) => {
      for (const entry of entryList.getEntries()) {
        console.log('[PERF] Tempo de Carregamento (LCP):', entry.startTime, 'ms');
        if (entry.startTime > 3000) {
          console.warn('[ALERTA] Site lento no mobile! Risco de bounce alto.');
        }
      }
    }).observe({ type: 'largest-contentful-paint', buffered: true });

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'BODY' || target.tagName === 'DIV') {
        console.log('[DATA] Clique em área vazia detectado em:', e.pageX, e.pageY);
      }
    };

    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  return null;
}
