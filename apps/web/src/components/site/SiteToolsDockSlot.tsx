'use client';

import dynamic from 'next/dynamic';

const SiteToolsDock = dynamic(
  () => import('@/components/site/SiteToolsDock').then((module) => module.SiteToolsDock),
  { ssr: false },
);

export function SiteToolsDockSlot() {
  return <SiteToolsDock />;
}
