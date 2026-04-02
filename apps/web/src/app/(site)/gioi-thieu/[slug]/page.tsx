import type { Metadata } from 'next';

import {
  generateIntroDetailMetadata,
  generateIntroStaticParams,
  renderIntroDetailPage,
} from '@/features/site/IntroRoutes';

type IntroPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return generateIntroStaticParams();
}

export async function generateMetadata({ params }: IntroPageProps): Promise<Metadata> {
  const { slug } = await params;
  return generateIntroDetailMetadata(slug);
}

export default async function GioiThieuChiTietPage({ params }: IntroPageProps) {
  const { slug } = await params;
  return renderIntroDetailPage(slug);
}
