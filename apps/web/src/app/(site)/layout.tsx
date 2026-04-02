import type { ReactNode } from 'react';

import { MagicCursor } from '@/components/common/MagicCursor';
import { ScrollAnimations } from '@/components/common/ScrollAnimations';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteHeader } from '@/components/site/SiteHeader';
import { SiteToolsDockSlot } from '@/components/site/SiteToolsDockSlot';

type SiteLayoutProps = {
  children: ReactNode;
};

export default function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <div className="page-shell">
      <MagicCursor />
      <ScrollAnimations />
      <SiteHeader />
      <main>{children}</main>
      <SiteToolsDockSlot />
      <SiteFooter />
    </div>
  );
}
