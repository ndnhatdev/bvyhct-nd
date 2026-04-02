export type DerivedFeaturedMedia = {
  id: number;
  slug: string | null;
  title: string | null;
  sourceUrl: string;
  legacyAttachmentUrl: string | null;
  localRelativePath: string | null;
  mediaType: string;
  mimeType: string;
  assetKind: string;
  postParent: number | null;
  altText: string | null;
  filesize: number | null;
  width: number | null;
  height: number | null;
};

export type DerivedSiteConfig = {
  schemaVersion: number;
  generatedAt: string;
  site: {
    name: string;
    baseUrl: string;
    language: string;
    timezone: string;
    organizationType: string;
    medicalSpecialty: string;
  };
  renderingPolicy: {
    runtimeReadsRawCrawl: boolean;
    runtimeReadsDerivedData: boolean;
    appScaffolded: boolean;
  };
  homepageRule: {
    cardStyle: string;
    cardRadius: number;
    cardShadow: string;
    heroAboutImageCrop: string;
  };
  contentTypeRoutes: Record<string, string>;
  contentTypeCounts: Record<string, number>;
};

export type NavigationItem = {
  label: string;
  href: string;
  kind?: string;
  children?: NavigationItem[];
};

export type NavigationData = {
  schemaVersion: number;
  generatedAt: string;
  items: NavigationItem[];
};

export type HomepageSection = {
  id: string;
  title: string;
  purpose: string;
  dataSources?: string[];
  feeds?: string[];
  targets?: string[];
  primaryActions?: Array<{ label: string; href: string }>;
};

export type HomepageData = {
  schemaVersion: number;
  generatedAt: string;
  sections: HomepageSection[];
};

export type DerivedPost = {
  id: number;
  legacyType: string;
  contentType: string;
  legacyUrl: string;
  legacyPath: string;
  route: string;
  slug: string;
  title: string;
  date: string;
  modified: string;
  categories: string[];
  tags: string[];
  excerptText: string | null;
  contentText: string | null;
  excerptHtml: string;
  contentHtml: string;
  attachmentUrls: string[];
  featuredMediaId: number | null;
  featuredMedia: DerivedFeaturedMedia | null;
};

export type PostsData = {
  schemaVersion: number;
  generatedAt: string;
  contentTypeRoutes: Record<string, string>;
  counts: Record<string, number>;
  items: DerivedPost[];
};

export type DerivedPage = {
  id: number;
  title: string;
  slug: string;
  route: string;
  legacyUrl: string;
  legacyPath: string;
  pageKind: string;
  status: string;
  categories: string[];
  excerptText: string | null;
  contentText: string | null;
  contentHtml: string;
  featuredMediaId: number | null;
  featuredMedia: DerivedFeaturedMedia | null;
};

export type PlannedDepartmentPage = {
  title: string;
  slug: string;
  route: string;
  group: string;
  pageKind: string;
  status: string;
  minimumContent: string[];
};

export type PagesData = {
  schemaVersion: number;
  generatedAt: string;
  legacyPages: DerivedPage[];
  plannedDepartmentPages: PlannedDepartmentPage[];
};

export type LegacyCategory = {
  id: number;
  name: string;
  slug: string;
  count: number;
  legacyLink: string;
  mappedPrimaryType: string;
  mappedPrimaryRoute: string | null;
};

export type CategoriesData = {
  schemaVersion: number;
  generatedAt: string;
  legacyCategories: LegacyCategory[];
  contentTypeCounts: Record<string, number>;
  contentTypeRoutes: Record<string, string>;
};

export type RedirectRule = {
  from: string;
  to: string;
  statusCode: number;
  reason: string;
};

export type RedirectsData = {
  schemaVersion: number;
  generatedAt: string;
  count: number;
  items: RedirectRule[];
};

export type AssetShortlistCandidate = {
  slug: string;
  title: string;
  legacyUrl: string;
  featuredMediaId: number | null;
  featuredMedia: DerivedFeaturedMedia | null;
  rationale: string;
  reviewStatus: string;
};

export type AssetShortlistsData = {
  schemaVersion: number;
  generatedAt: string;
  selectionCriteria: string[];
  sections: {
    hero: AssetShortlistCandidate[];
    about: AssetShortlistCandidate[];
    news: AssetShortlistCandidate[];
    contact: AssetShortlistCandidate[];
  };
};

export type OrganizationContact = {
  address: string | null;
  telephone: string | null;
  email: string | null;
  website: string | null;
};

export type SeoImage = {
  url: string;
  width?: number;
  height?: number;
  alt?: string;
};

export type MediaManifestItem = {
  id: number;
  slug: string | null;
  title: string | null;
  sourceUrl: string;
  legacyAttachmentUrl: string | null;
  localRelativePath: string | null;
  mediaType: string;
  mimeType: string;
  assetKind: string;
  postParent: number | null;
  altText: string | null;
  filesize: number | null;
  width: number | null;
  height: number | null;
};

export type MediaManifestData = {
  schemaVersion: number;
  generatedAt: string;
  counts: {
    items: number;
    byAssetKind: Record<string, number>;
    byMediaType: Record<string, number>;
  };
  items: MediaManifestItem[];
};

export type AttachmentItem = {
  url: string;
  title: string;
  mimeType: string | null;
  assetKind: string | null;
  filesize: number | null;
};

export type MigratedRichContent = {
  html: string;
  attachments: AttachmentItem[];
};
