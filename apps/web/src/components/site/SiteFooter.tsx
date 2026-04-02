import Image from 'next/image';
import Link from 'next/link';

import { SITE_LOGO_HEIGHT, SITE_LOGO_PATH, SITE_LOGO_WIDTH } from '@/lib/brand';
import { getNavigation, getOrganizationContact, getSiteConfig } from '@/lib/content/derived-loaders';

export async function SiteFooter() {
  const [navigation, siteConfig, contact] = await Promise.all([
    getNavigation(),
    getSiteConfig(),
    getOrganizationContact(),
  ]);

  return (
    <footer className="site-footer">
      <div className="page-shell__inner site-footer__inner">
        <section className="site-footer__brand">
          <p className="site-footer__eyebrow">Cổng thông tin chính thức</p>
          <Link aria-label={siteConfig.site.name} className="site-footer__logo" href="/">
            <Image alt={siteConfig.site.name} height={SITE_LOGO_HEIGHT} src={SITE_LOGO_PATH} width={SITE_LOGO_WIDTH} />
          </Link>
          <p>
            Website mới được triển khai theo hướng nội dung công khai, định vị chuẩn bệnh viện và ngôn
            ngữ hình ảnh y học cổ truyền Việt Nam.
          </p>
          <div className="site-footer__social">
            <a
              href="https://www.facebook.com/B%E1%BB%87nh-Vi%E1%BB%87n-Y-H%E1%BB%8Dc-C%E1%BB%95-truy%E1%BB%81n-Nam-%C4%90%E1%BB%8Bnh-1175431959239715/"
              target="_blank"
              rel="noreferrer"
              className="site-footer__social-link"
              aria-label="Facebook Bệnh viện Y học Cổ truyền Nam Định"
            >
              <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <span>Facebook</span>
            </a>
          </div>
        </section>

        <section>
          <h3>Liên hệ</h3>
          <ul className="site-footer__list">
            {contact.address ? <li>{contact.address}</li> : null}
            {contact.telephone ? (
              <li>
                <a href={`tel:${contact.telephone}`}>{contact.telephone}</a>
              </li>
            ) : null}
            {contact.email ? (
              <li>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
            ) : null}
            {contact.website ? (
              <li>
                <a href={contact.website}>{contact.website}</a>
              </li>
            ) : null}
          </ul>
        </section>

        <section>
          <h3>Điều hướng</h3>
          <ul className="site-footer__list">
            {navigation.items.map((item) => (
              <li key={`footer-${item.href}`}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </footer>
  );
}
