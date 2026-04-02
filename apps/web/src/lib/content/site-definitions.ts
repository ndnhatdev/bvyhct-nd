export type PostHubDefinition = {
  route: string;
  title: string;
  description: string;
  contentType: string;
};

export const HOME_ROUTE = '/';
export const ABOUT_ROUTE = '/gioi-thieu';
export const DEPARTMENTS_ROUTE = '/chuyen-khoa';
export const CONTACT_ROUTE = '/lien-he';

export const POST_HUB_DEFINITIONS = {
  '/tin-tuc': {
    route: '/tin-tuc',
    title: 'Tin tức',
    description:
      'Tin bệnh viện, hoạt động chuyên môn và các cập nhật công khai của Bệnh viện Y học Cổ truyền Nam Định.',
    contentType: 'Post',
  },
  '/thong-bao': {
    route: '/thong-bao',
    title: 'Thông báo',
    description:
      'Thông báo chung, quyết định và các nội dung hành chính công khai của Bệnh viện Y học Cổ truyền Nam Định.',
    contentType: 'Notice',
  },
  '/dau-thau-mua-sam': {
    route: '/dau-thau-mua-sam',
    title: 'Đấu thầu / Mua sắm',
    description:
      'Thông tin chào giá, đấu thầu, mua sắm và nhu cầu thuê dịch vụ của Bệnh viện Y học Cổ truyền Nam Định.',
    contentType: 'ProcurementNotice',
  },
  '/cong-khai': {
    route: '/cong-khai',
    title: 'Công khai',
    description:
      'Thông tin công khai ngân sách, tài sản và hoạt động tài chính công của Bệnh viện Y học Cổ truyền Nam Định.',
    contentType: 'PublicDisclosure',
  },
  '/thong-tin-thuoc': {
    route: '/thong-tin-thuoc',
    title: 'Thông tin thuốc',
    description:
      'Bản tin, cảnh báo và thông tin thuốc phục vụ chuyên môn tại Bệnh viện Y học Cổ truyền Nam Định.',
    contentType: 'DrugSafetyPost',
  },
  '/thu-vien-anh': {
    route: '/thu-vien-anh',
    title: 'Thư viện ảnh',
    description:
      'Hình ảnh hoạt động chuyên môn, sự kiện và đời sống bệnh viện của Bệnh viện Y học Cổ truyền Nam Định.',
    contentType: 'Gallery',
  },
  '/hoat-dong-doan-the': {
    route: '/hoat-dong-doan-the',
    title: 'Hoạt động đoàn thể',
    description:
      'Tin hoạt động đoàn thể, phong trào nội bộ và các sự kiện tập thể của Bệnh viện Y học Cổ truyền Nam Định.',
    contentType: 'ActivityPost',
  },
} satisfies Record<string, PostHubDefinition>;

export type PostHubRoute = keyof typeof POST_HUB_DEFINITIONS;

export const STATIC_SITE_ROUTES = [
  HOME_ROUTE,
  ABOUT_ROUTE,
  DEPARTMENTS_ROUTE,
  '/tin-tuc',
  '/thong-bao',
  '/dau-thau-mua-sam',
  '/cong-khai',
  '/hoat-dong-doan-the',
  '/thong-tin-thuoc',
  '/thu-vien-anh',
  CONTACT_ROUTE,
] as const;

export function isPostHubRoute(route: string): route is PostHubRoute {
  return route in POST_HUB_DEFINITIONS;
}

export function getPostHubDefinition(route: PostHubRoute) {
  return POST_HUB_DEFINITIONS[route];
}
