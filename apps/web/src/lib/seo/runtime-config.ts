import { getSiteConfig } from '@/lib/content/derived-loaders';

export type LaunchEnvironment = 'development' | 'staging' | 'production';

export type LaunchRuntimeConfig = {
  environment: LaunchEnvironment;
  siteUrl: string;
  noindex: boolean;
};

function normalizeSiteUrl(url: string): string {
  return url.trim().replace(/\/+$/, '');
}

function getEnvironment(noindex: boolean): LaunchEnvironment {
  const env = process.env.SITE_ENV?.trim().toLowerCase();

  if (env === 'production' || env === 'staging' || env === 'development') {
    return env;
  }

  if (noindex) {
    return 'staging';
  }

  return process.env.NODE_ENV === 'development' ? 'development' : 'production';
}

export async function getLaunchRuntimeConfig(): Promise<LaunchRuntimeConfig> {
  const siteConfig = await getSiteConfig();
  const noindex = process.env.SEO_NOINDEX === '1';
  const rawSiteUrl = process.env.SITE_URL?.trim() || process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const siteUrl = normalizeSiteUrl(rawSiteUrl || siteConfig.site.baseUrl);

  return {
    environment: getEnvironment(noindex),
    siteUrl,
    noindex,
  };
}
