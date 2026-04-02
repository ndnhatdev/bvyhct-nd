import type { Metadata } from 'next';

import { StructuredData } from '@/components/seo/StructuredData';
import { getSiteConfig } from '@/lib/content/derived-loaders';
import { buildBreadcrumbJsonLd } from '@/lib/seo/json-ld';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { ContactForm } from '@/components/site/ContactForm';
import { GoogleMap } from '@/components/site/GoogleMap';

const CONTACT_DESCRIPTION =
  'Thông tin liên hệ, địa chỉ, hotline, email của Bệnh viện Y học Cổ truyền Nam Định cùng form liên hệ và bản đồ chỉ đường.';

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: 'Liên hệ',
    description: CONTACT_DESCRIPTION,
    route: '/lien-he',
  });
}

export default async function LienHePage() {
  const siteConfig = await getSiteConfig();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd(siteConfig.site.baseUrl, [
    { name: 'Trang chủ', path: '/' },
    { name: 'Liên hệ', path: '/lien-he' },
  ]);

  return (
    <div className="page-shell__inner site-stack">
      <StructuredData data={breadcrumbJsonLd} id="breadcrumb-contact-jsonld" />

      <section className="contact-page">
        <div className="contact-page__header">
          <p className="page-hero__eyebrow">Liên hệ</p>
          <h1>Liên hệ Bệnh viện Y học Cổ truyền Nam Định</h1>
          <p className="contact-page__description">
            Quý vị có thể liên hệ với bệnh viện qua các kênh thông tin dưới đây hoặc gửi tin nhắn qua form liên hệ.
          </p>
        </div>

        <div className="contact-page__grid">
          <div className="contact-page__info">
            <div className="contact-info-card">
              <h3>Thông tin liên hệ</h3>
              <ul className="contact-info-list">
                <li>
                  <strong>Địa chỉ:</strong>
                  <span>Số 1 Đường Tuệ Tĩnh, Phường Lộc Hạ, TP Nam Định, Tỉnh Nam Định</span>
                </li>
                <li>
                  <strong>Hotline:</strong>
                  <a href="tel:0967321414">0967.32.1414</a>
                </li>
                <li>
                  <strong>Email:</strong>
                  <a href="mailto:bvyhctnd@gmail.com">bvyhctnd@gmail.com</a>
                </li>
                <li>
                  <strong>Website:</strong>
                  <a href="https://benhvienyhoccotruyennd.com" target="_blank" rel="noreferrer">
                    benhvienyhoccotruyennd.com
                  </a>
                </li>
              </ul>
            </div>

            <ContactForm />
          </div>

          <div className="contact-page__map">
            <GoogleMap />
          </div>
        </div>
      </section>
    </div>
  );
}
