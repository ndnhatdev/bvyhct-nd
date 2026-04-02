'use client';

import dynamic from 'next/dynamic';

const SiteToolsDock = dynamic(
  () => import('@/components/site/SiteToolsDock').then((module) => module.SiteToolsDock),
  { ssr: false },
);

export function SiteToolsDockSlot() {
  if (process.env.NEXT_PUBLIC_ENABLE_SITE_TOOLS === 'false') {
    return null;
  }

  return <SiteToolsDock />;
}
