import type { Metadata } from 'next';

import { buildPageMetadata } from '@/lib/seo/metadata';
import { HomePageCore } from '@/features/home/HomePageCore';

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: 'Trang chủ',
    description:
      'Website chính thức của Bệnh viện Y học Cổ truyền Nam Định với thông tin giới thiệu, tin tức, thông báo và hướng dẫn người bệnh.',
    route: '/',
  });
}

export default async function HomePage() {
  return <HomePageCore />;
}
