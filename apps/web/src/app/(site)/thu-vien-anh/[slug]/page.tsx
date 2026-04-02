import type { Metadata } from 'next';

import {
  generatePostDetailMetadata,
  generatePostStaticParams,
  renderPostDetailPage,
} from '@/features/site/PostHubRoutes';

type GalleryPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return generatePostStaticParams('/thu-vien-anh');
}

export async function generateMetadata({ params }: GalleryPageProps): Promise<Metadata> {
  const { slug } = await params;
  return generatePostDetailMetadata('/thu-vien-anh', slug);
}

export default async function ThuVienAnhChiTietPage({ params }: GalleryPageProps) {
  const { slug } = await params;
  return renderPostDetailPage('/thu-vien-anh', slug);
}
