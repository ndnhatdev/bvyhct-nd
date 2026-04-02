import type { Metadata } from 'next';

import { generatePostHubMetadata, renderPostHubPage } from '@/features/site/PostHubRoutes';

export async function generateMetadata(): Promise<Metadata> {
  return generatePostHubMetadata('/thong-tin-thuoc');
}

export default async function ThongTinThuocPage() {
  return renderPostHubPage('/thong-tin-thuoc');
}
