'use client';

import { useEffect, useRef } from 'react';
import VCCatalog from '@/lib/vc-catalog';

/**
 * Related products and consultations from the VastuCart network, shown under a tool.
 * What appears (and whether anything does) is set in the ads console; with nothing to show it renders nothing.
 */
export function NetworkRelated({ context, topic, placement = 'tool-result-related' }: { context: string; topic?: string; placement?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const c = VCCatalog.mount(ref.current, { endpoint: '/api/n', site: 'tools', placement, context, topic });
    return () => c.destroy();
  }, [context, topic, placement]);
  return <div ref={ref} />;
}
