import type { Metadata } from 'next';

import {
  generatePostDetailMetadata,
  generatePostStaticParams,
  renderPostDetailPage,
} from '@/features/site/PostHubRoutes';

type ActivityPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return generatePostStaticParams('/hoat-dong-doan-the');
}

export async function generateMetadata({ params }: ActivityPageProps): Promise<Metadata> {
  const { slug } = await params;
  return generatePostDetailMetadata('/hoat-dong-doan-the', slug);
}

export default async function HoatDongChiTietPage({ params }: ActivityPageProps) {
  const { slug } = await params;
  return renderPostDetailPage('/hoat-dong-doan-the', slug);
}
