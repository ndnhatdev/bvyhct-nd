import type { Metadata } from 'next';

import {
  generateDepartmentDetailMetadata,
  generateDepartmentStaticParams,
  renderDepartmentDetailPage,
} from '@/features/site/DepartmentRoutes';

type DepartmentPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return generateDepartmentStaticParams();
}

export async function generateMetadata({ params }: DepartmentPageProps): Promise<Metadata> {
  const { slug } = await params;
  return generateDepartmentDetailMetadata(slug);
}

export default async function ChuyenKhoaChiTietPage({ params }: DepartmentPageProps) {
  const { slug } = await params;
  return renderDepartmentDetailPage(slug);
}
