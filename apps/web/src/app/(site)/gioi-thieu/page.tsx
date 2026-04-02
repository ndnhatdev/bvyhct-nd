import type { Metadata } from 'next';

import { generateIntroHubMetadata, renderIntroHubPage } from '@/features/site/IntroRoutes';

export async function generateMetadata(): Promise<Metadata> {
  return generateIntroHubMetadata();
}

export default async function GioiThieuPage() {
  return renderIntroHubPage();
}
