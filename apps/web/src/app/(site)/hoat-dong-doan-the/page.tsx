import type { Metadata } from 'next';

import { generatePostHubMetadata, renderPostHubPage } from '@/features/site/PostHubRoutes';

export async function generateMetadata(): Promise<Metadata> {
  return generatePostHubMetadata('/hoat-dong-doan-the');
}

export default async function HoatDongDoanThePage() {
  return renderPostHubPage('/hoat-dong-doan-the');
}
