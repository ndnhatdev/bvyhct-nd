import type { Metadata } from 'next';

import { generatePostHubMetadata, renderPostHubPage } from '@/features/site/PostHubRoutes';

export async function generateMetadata(): Promise<Metadata> {
  return generatePostHubMetadata('/thu-vien-anh');
}

export default async function ThuVienAnhPage() {
  return renderPostHubPage('/thu-vien-anh');
}
