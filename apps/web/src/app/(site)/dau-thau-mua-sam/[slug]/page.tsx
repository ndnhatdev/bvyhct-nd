import type { Metadata } from 'next';

import {
  generatePostDetailMetadata,
  generatePostStaticParams,
  renderPostDetailPage,
} from '@/features/site/PostHubRoutes';

type ProcurementPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return generatePostStaticParams('/dau-thau-mua-sam');
}

export async function generateMetadata({ params }: ProcurementPageProps): Promise<Metadata> {
  const { slug } = await params;
  return generatePostDetailMetadata('/dau-thau-mua-sam', slug);
}

export default async function DauThauChiTietPage({ params }: ProcurementPageProps) {
  const { slug } = await params;
  return renderPostDetailPage('/dau-thau-mua-sam', slug);
}
