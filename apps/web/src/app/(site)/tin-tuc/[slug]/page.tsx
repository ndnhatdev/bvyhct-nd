import type { Metadata } from 'next';

import {
  generatePostDetailMetadata,
  generatePostStaticParams,
  renderPostDetailPage,
} from '@/features/site/PostHubRoutes';

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return generatePostStaticParams('/tin-tuc');
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  return generatePostDetailMetadata('/tin-tuc', slug);
}

export default async function TinTucChiTietPage({ params }: PostPageProps) {
  const { slug } = await params;
  return renderPostDetailPage('/tin-tuc', slug);
}
