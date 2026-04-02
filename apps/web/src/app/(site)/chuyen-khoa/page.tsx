import type { Metadata } from 'next';

import {
  generateDepartmentsHubMetadata,
  renderDepartmentsHubPage,
} from '@/features/site/DepartmentRoutes';

export async function generateMetadata(): Promise<Metadata> {
  return generateDepartmentsHubMetadata();
}

export default async function ChuyenKhoaPage() {
  return renderDepartmentsHubPage();
}
