import type { Metadata } from 'next';

import { generatePostHubMetadata, renderPostHubPage } from '@/features/site/PostHubRoutes';

export async function generateMetadata(): Promise<Metadata> {
  return generatePostHubMetadata('/cong-khai');
}

export default async function CongKhaiPage() {
  return renderPostHubPage('/cong-khai');
}
