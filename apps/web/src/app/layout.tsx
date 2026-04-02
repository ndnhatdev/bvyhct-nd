import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Be_Vietnam_Pro, Inter, Montserrat, Open_Sans, Mulish, Sarabun } from 'next/font/google';
import Script from 'next/script';

import { StructuredData } from '@/components/seo/StructuredData';
import { SITE_LOGO_PATH } from '@/lib/brand';
import { getOrganizationContact, getSiteConfig } from '@/lib/content/derived-loaders';
import { buildOrganizationJsonLd } from '@/lib/seo/json-ld';
import { buildRootMetadata } from '@/lib/seo/metadata';
import { getLaunchRuntimeConfig } from '@/lib/seo/runtime-config';
import '@/styles/globals.css';

const DOM_SANITIZER_SCRIPT = String.raw`
  (() => {
    const processedAttrPattern = /^__processed_.*__$/;

    const sanitizeElement = (node) => {
      if (!(node instanceof Element)) return;

      if (node.hasAttribute('bis_skin_checked')) {
        node.removeAttribute('bis_skin_checked');
      }

      if (node.hasAttribute('bis_register')) {
        node.removeAttribute('bis_register');
      }

      for (const attr of Array.from(node.attributes)) {
        if (processedAttrPattern.test(attr.name)) {
          node.removeAttribute(attr.name);
        }
      }
    };

    const sanitizeTree = (root) => {
      sanitizeElement(root);
      if (!(root instanceof Element)) return;

      root.querySelectorAll('[bis_skin_checked], [bis_register]').forEach(sanitizeElement);
      root.querySelectorAll('*').forEach(sanitizeElement);
    };

    sanitizeTree(document.documentElement);

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === 'attributes') {
          sanitizeElement(mutation.target);
        }

        for (const node of Array.from(mutation.addedNodes)) {
          sanitizeTree(node);
        }
      }
    });

    observer.observe(document.documentElement, {
      subtree: true,
      childList: true,
      attributes: true,
    });
  })();
`;

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-be-vietnam',
  weight: ['400', '500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-inter',
  weight: ['400', '500', '600', '700'],
});

const montserrat = Montserrat({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-montserrat',
  weight: ['400', '500', '600', '700'],
});

const openSans = Open_Sans({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-open-sans',
  weight: ['400', '500', '600', '700'],
});

const mulish = Mulish({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-mulish',
  weight: ['400', '500', '600', '700'],
});

const sarabun = Sarabun({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-sarabun',
  weight: ['400', '500', '600', '700'],
});

export async function generateMetadata(): Promise<Metadata> {
  return buildRootMetadata();
}

type RootLayoutProps = {
  children: ReactNode;
};

export default async function RootLayout({ children }: RootLayoutProps) {
  const siteConfig = await getSiteConfig();
  const runtimeConfig = await getLaunchRuntimeConfig();
  const contact = await getOrganizationContact();
  const organizationJsonLd = buildOrganizationJsonLd({
    siteName: siteConfig.site.name,
    siteUrl: runtimeConfig.siteUrl,
    organizationType: siteConfig.site.organizationType,
    medicalSpecialty: siteConfig.site.medicalSpecialty,
    contact,
    logoUrl: new URL(SITE_LOGO_PATH, runtimeConfig.siteUrl).toString(),
  });

  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${beVietnamPro.variable} ${inter.variable} ${montserrat.variable} ${openSans.variable} ${mulish.variable} ${sarabun.variable}`}
    >
      <head>
        {/* Progressive enhancement: add data-js immediately when JS runs,
            so CSS can show content by default (no-JS fallback) and GSAP
            only takes over after this attribute is set. */}
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.dataset.js='';` }} />
      </head>
      <body suppressHydrationWarning>
        <Script id="dom-sanitizer" strategy="beforeInteractive">
          {DOM_SANITIZER_SCRIPT}
        </Script>
        <Script
          src="https://cdn.redai.vn/live-chat/v1/redai-chat-widget-shadow.js"
          data-key="redai_eyJpdiI6ImQ1MWI1OWFiMTc5ZDNhN2NjNmFiYTQwNTk2NDRjOTZmIiwiYXV0aFRhZyI6ImVjY2IwZWFlMWQ4YTY5MTNmOTRkYjRmYTFhYTVkMGRhIiwiZW5jcnlwdGVkIjoiNjRjM2FlNGJkYjc4OTJkM2Q0ZTAxOWMzMzllMjhlMTQwZWUyM2U5YThiZjAxMDg3MzRhODM5MTU4YjBlYmUxNGU5NjE5MmFmMjdjZmFhYjdiMWM1YWY1MGFmMGYyODg4OGU1ODcyODg0MTIyMjYzY2ZmYTI5ZTc2Njk4MDdlMDg1YmI1NjRhMDQxZWM1OTBlYTFjNDU5ZWM4MzgyYjc3MDBkNTQyZjcwYjJlNDViY2ZjZjUxNTI3ZWI4MTY5ZDYxMzkwM2VlYTNmMDI4MjQ1OWJmODY1M2Y2OWNjNzI2MWRjNmZhNjhiZjdmMjE5NWVkYzBjYWQ5MzA0ZDgxMzZlNTAwYjNhNjRjMmZiYTFmOTE3N2EzM2Q2MmIxNDc2YmVmYjdiMWQwYWMwZjg2ZDc0ODJlZDljMzhmOGExOWE1ODljODVjYmJlY2ZkNTNjZGQxNGQ2YmY3NjM3ZTlkODdlNzEzMzM3MWIwMThjMjEyZTc5NjkzYzRmNzA0NzczMjQ2ZmUifQ=="
          strategy="afterInteractive"
        />
        <StructuredData data={organizationJsonLd} id="organization-jsonld" />
        {children}
      </body>
    </html>
  );
}
