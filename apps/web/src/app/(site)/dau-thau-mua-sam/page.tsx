import type { Metadata } from 'next';

import { generatePostHubMetadata, renderPostHubPage } from '@/features/site/PostHubRoutes';

export async function generateMetadata(): Promise<Metadata> {
  return generatePostHubMetadata('/dau-thau-mua-sam');
}

export default async function DauThauMuaSamPage() {
  return renderPostHubPage('/dau-thau-mua-sam');
}
