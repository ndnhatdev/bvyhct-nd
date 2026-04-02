import type { Metadata } from 'next';

import { generatePostHubMetadata, renderPostHubPage } from '@/features/site/PostHubRoutes';

export async function generateMetadata(): Promise<Metadata> {
  return generatePostHubMetadata('/thong-bao');
}

export default async function ThongBaoPage() {
  return renderPostHubPage('/thong-bao');
}
