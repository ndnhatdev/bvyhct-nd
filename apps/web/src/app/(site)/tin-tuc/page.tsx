import type { Metadata } from 'next';

import { generatePostHubMetadata, renderPostHubPage } from '@/features/site/PostHubRoutes';

export async function generateMetadata(): Promise<Metadata> {
  return generatePostHubMetadata('/tin-tuc');
}

export default async function TinTucPage() {
  return renderPostHubPage('/tin-tuc');
}
