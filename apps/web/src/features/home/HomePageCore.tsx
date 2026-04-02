import Image from 'next/image';
import Link from 'next/link';

import { ContactForm } from '@/components/site/ContactForm';
import { GallerySlider } from '@/components/site/GallerySlider';
import { GoogleMap } from '@/components/site/GoogleMap';
import { HeroPillsSlideshow } from '@/components/site/HeroPillsSlideshow';
import { FeatureIcon } from '@/components/common/FeatureIcon';
import { StructuredData } from '@/components/seo/StructuredData';
import {
  getAssetShortlists,
  getContactPage,
  getDepartmentPages,
  getDisplayDescription,
  getHomepage,
  getIntroPages,
  getNavigation,
  getPostsByHubRoute,
  getSiteConfig,
} from '@/lib/content/derived-loaders';
import { buildBreadcrumbJsonLd } from '@/lib/seo/json-ld';

const treatmentMethods = [
  {
    title: 'Châm cứu và thủy châm',
    description:
      'Nhóm kỹ thuật điều trị cốt lõi của y học cổ truyền, hỗ trợ giảm đau và phục hồi chức năng.',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&h=1067&fit=crop',
  },
  {
    title: 'Xoa bóp bấm huyệt',
    description:
      'Can thiệp điều trị kết hợp chăm sóc cơ xương khớp, lưu thông khí huyết và giảm căng cứng.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=1067&fit=crop',
  },
  {
    title: 'Dược liệu và thuốc cổ truyền',
    description:
      'Ứng dụng vị thuốc cổ truyền, dược liệu và bản tin thông tin thuốc trong thực hành lâm sàng.',
    image: 'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=800&h=1067&fit=crop',
  },
];

const faqItems = [
  {
    question: 'Bệnh viện có nhận khám và điều trị theo bảo hiểm y tế không?',
    answer:
      'Bệnh viện Y học Cổ truyền Nam Định là cơ sở khám chữa bệnh công lập, có ký hợp đồng khám chữa bệnh bảo hiểm y tế. Người bệnh mang thẻ BHYT đúng tuyến sẽ được hưởng quyền lợi theo quy định của Bộ Y tế.',
  },
  {
    question: 'Quy trình tiếp đón và khám bệnh tại bệnh viện diễn ra như thế nào?',
    answer:
      'Người bệnh đến tiếp đón sẽ được hướng dẫn đăng ký thông tin, sau đó chờ khám chuyên môn. Bác sĩ chỉ định phác đồ điều trị phù hợp — có thể bao gồm châm cứu, xoa bóp, thuốc cổ truyền hoặc phục hồi chức năng. Sau điều trị, người bệnh nhận dặn dò và hỗ trợ theo dõi tiếp theo.',
  },
  {
    question: 'Bệnh viện áp dụng những phương pháp điều trị y học cổ truyền nào?',
    answer:
      'Bệnh viện triển khai các nhóm kỹ thuật cốt lõi của YHCT gồm: châm cứu và thủy châm, xoa bóp bấm huyệt, sử dụng dược liệu và thuốc cổ truyền, kết hợp phục hồi chức năng. Các phác đồ được xây dựng dựa trên định hướng YHCT kết hợp y học hiện đại.',
  },
  {
    question: 'Giờ làm việc và cách liên hệ với bệnh viện?',
    answer:
      'Bệnh viện làm việc các ngày trong tuần theo giờ hành chính. Để được hướng dẫn cụ thể và đặt lịch khám, vui lòng liên hệ hotline hoặc truy cập trang Liên hệ để xem thông tin đầy đủ.',
  },
  {
    question: 'Tra cứu thông tin thuốc và danh mục giá ở đâu?',
    answer:
      'Trang Thông tin thuốc cập nhật cảnh báo, thu hồi và bản tin thuốc định kỳ. Danh mục giá và thông tin công khai ngân sách có thể tra cứu tại trang Công khai. Cả hai đều truy cập được từ menu điều hướng chính.',
  },
];

const processSteps = [
  'Tiếp đón, hướng dẫn và xác nhận thông tin người bệnh.',
  'Khám chuyên môn và chỉ định theo định hướng điều trị phù hợp.',
  'Thực hiện điều trị, phục hồi chức năng hoặc kê đơn thuốc theo phác đồ.',
  'Theo dõi, dặn dò và hỗ trợ liên hệ sau điều trị khi cần.',
];

const guideCards = [
  {
    title: 'Hướng dẫn người bệnh',
    description:
      'Tổng hợp các bước chuẩn bị hồ sơ, quy trình tiếp đón và hỗ trợ liên hệ khi đến khám.',
    href: '/lien-he',
    icon: 'process' as const,
  },
  {
    title: 'Danh mục giá & công khai',
    description:
      'Theo dõi các công bố công khai, ngân sách và biểu mẫu đính kèm đang được lưu hành.',
    href: '/cong-khai',
    icon: 'price-list' as const,
  },
  {
    title: 'Thông tin thuốc',
    description: 'Cập nhật cảnh báo, thu hồi thuốc và bản tin thông tin thuốc phục vụ chuyên môn.',
    href: '/thong-tin-thuoc',
    icon: 'drug-info' as const,
  },
  {
    title: 'Hotline & liên hệ nhanh',
    description:
      'Liên hệ với bệnh viện để được hướng dẫn tiếp đón, hỗ trợ người bệnh và tra cứu thông tin.',
    href: '/lien-he',
    icon: 'contact' as const,
  },
];

const quickAccessBlueprint = [
  { title: 'Chuyên khoa', href: '/chuyen-khoa', icon: 'departments' as const },
  { title: 'Danh mục giá', href: '/cong-khai', icon: 'price-list' as const },
  { title: 'Thông tin thuốc', href: '/thong-tin-thuoc', icon: 'drug-info' as const },
  { title: 'Thư viện ảnh', href: '/thu-vien-anh', icon: 'gallery' as const },
  { title: 'Tin bệnh viện', href: '/tin-tuc', icon: 'news' as const },
  { title: 'Hotline', href: '/lien-he', icon: 'hotline' as const },
];

function formatDate(date: string) {
  return new Intl.DateTimeFormat('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date(date));
}

export async function HomePageCore() {
  const [
    homepage,
    navigation,
    introPages,
    departments,
    assetShortlists,
    tinTuc,
    thongBao,
    congKhai,
    thongTinThuoc,
    gallery,
    siteConfig,
    contactPage,
  ] = await Promise.all([
    getHomepage(),
    getNavigation(),
    getIntroPages(),
    getDepartmentPages(),
    getAssetShortlists(),
    getPostsByHubRoute('/tin-tuc'),
    getPostsByHubRoute('/thong-bao'),
    getPostsByHubRoute('/cong-khai'),
    getPostsByHubRoute('/thong-tin-thuoc'),
    getPostsByHubRoute('/thu-vien-anh'),
    getSiteConfig(),
    getContactPage(),
  ]);

  const heroImages = assetShortlists.sections.hero;
  const aboutImages = assetShortlists.sections.about.slice(0, 3);
  const contactImage = assetShortlists.sections.contact[0]?.featuredMedia ?? null;
  const awardsPage =
    introPages.find((page) => page.slug === 'nhung-phan-thuong-cao-quy') ?? introPages[0];
  const historyPage =
    introPages.find((page) => page.slug === 'lich-su-hinh-thanh-va-phat-trien') ?? introPages[0];
  const introPage = introPages.find((page) => page.slug === 'loi-gioi-thieu') ?? introPages[0];

  const quickLinks = quickAccessBlueprint.map((item) => ({
    ...item,
    description:
      navigation.items
        .find((navItem) => navItem.href === item.href)
        ?.children?.map((child) => child.label)
        .slice(0, 2)
        .join(' · ') ?? 'Truy cập nhanh tới nhóm nội dung quan trọng.',
  }));

  const milestoneCards = [
    {
      title: 'Lịch sử hình thành và phát triển',
      description: getDisplayDescription(
        historyPage.title,
        historyPage.excerptText,
        historyPage.contentText,
        'Câu chuyện hình thành và phát triển của bệnh viện.',
      ),
      href: historyPage.route,
    },
    {
      title: 'Những phần thưởng cao quý',
      description:
        'Tổng hợp các dấu mốc, thành tích và ghi nhận quan trọng của bệnh viện trong từng giai đoạn.',
      href: awardsPage.route,
    },
    {
      title: 'Bản sắc bệnh viện YHCT',
      description:
        'Kết hợp tinh hoa y học cổ truyền với thực hành điều trị hiện đại và lấy người bệnh làm trung tâm.',
      href: introPage.route,
    },
  ];

  const featuredNewsColumns = [
    {
      title: 'Tin bệnh viện',
      href: '/tin-tuc',
      posts: tinTuc.slice(0, 2),
    },
    {
      title: 'Thông báo',
      href: '/thong-bao',
      posts: thongBao.slice(0, 2),
    },
    {
      title: 'Công khai',
      href: '/cong-khai',
      posts: congKhai.slice(0, 2),
    },
    {
      title: 'Thông tin thuốc',
      href: '/thong-tin-thuoc',
      posts: thongTinThuoc.slice(0, 2),
    },
  ];
  const galleryItems = gallery.slice(0, 8).map((item) => ({
    ...item,
    displayDate: item.date ? formatDate(item.date) : undefined,
  }));

  const breadcrumbJsonLd = buildBreadcrumbJsonLd(siteConfig.site.baseUrl, [
    { name: 'Trang chủ', path: '/' },
  ]);

  return (
    <div className="site-home">
      <StructuredData data={breadcrumbJsonLd} id="breadcrumb-homepage-jsonld" />

      <section className="home-hero">
        <div className="page-shell__inner home-hero__inner">
          <div className="home-hero__content">
            <p className="page-hero__eyebrow home-hero__slogan">
              Sáng Y đức – Sâu Y lý – Vững Y thuật
            </p>
            <h1>{homepage.sections[0]?.title ?? siteConfig.site.name}</h1>
            <p className="home-hero__description">
              {introPage
                ? getDisplayDescription(
                    introPage.title,
                    introPage.excerptText,
                    introPage.contentText,
                    'Bệnh viện công lập chuyên khoa y học cổ truyền của tỉnh Nam Định.',
                  )
                : homepage.sections[0]?.purpose}
            </p>
            <div className="page-hero__actions">
              <Link className="button-link" href="/tin-tuc">
                Xem tin mới <span aria-hidden="true">→</span>
              </Link>
              <Link className="button-link button-link--secondary" href="/lien-he">
                Liên hệ
              </Link>
            </div>
          </div>

          <div className="home-hero__media">
            <HeroPillsSlideshow images={heroImages} />
            <div className="home-hero__ornament home-hero__ornament--ring" />
            <div className="home-hero__ornament home-hero__ornament--lotus">
              <svg
                aria-hidden="true"
                fill="none"
                viewBox="0 0 120 120"
                xmlns="http://www.w3.org/2000/svg"
              >
                <ellipse
                  cx="60"
                  cy="26"
                  fill="rgba(247,165,130,0.22)"
                  rx="9"
                  ry="26"
                  transform="rotate(0 60 60)"
                />
                <ellipse
                  cx="60"
                  cy="26"
                  fill="rgba(247,165,130,0.22)"
                  rx="9"
                  ry="26"
                  transform="rotate(45 60 60)"
                />
                <ellipse
                  cx="60"
                  cy="26"
                  fill="rgba(247,165,130,0.22)"
                  rx="9"
                  ry="26"
                  transform="rotate(90 60 60)"
                />
                <ellipse
                  cx="60"
                  cy="26"
                  fill="rgba(247,165,130,0.22)"
                  rx="9"
                  ry="26"
                  transform="rotate(135 60 60)"
                />
                <ellipse
                  cx="60"
                  cy="26"
                  fill="rgba(247,165,130,0.22)"
                  rx="9"
                  ry="26"
                  transform="rotate(180 60 60)"
                />
                <ellipse
                  cx="60"
                  cy="26"
                  fill="rgba(247,165,130,0.22)"
                  rx="9"
                  ry="26"
                  transform="rotate(225 60 60)"
                />
                <ellipse
                  cx="60"
                  cy="26"
                  fill="rgba(247,165,130,0.22)"
                  rx="9"
                  ry="26"
                  transform="rotate(270 60 60)"
                />
                <ellipse
                  cx="60"
                  cy="26"
                  fill="rgba(247,165,130,0.22)"
                  rx="9"
                  ry="26"
                  transform="rotate(315 60 60)"
                />
                <ellipse
                  cx="60"
                  cy="36"
                  fill="rgba(247,165,130,0.42)"
                  rx="6.5"
                  ry="20"
                  transform="rotate(0 60 60)"
                />
                <ellipse
                  cx="60"
                  cy="36"
                  fill="rgba(247,165,130,0.42)"
                  rx="6.5"
                  ry="20"
                  transform="rotate(90 60 60)"
                />
                <ellipse
                  cx="60"
                  cy="36"
                  fill="rgba(247,165,130,0.42)"
                  rx="6.5"
                  ry="20"
                  transform="rotate(180 60 60)"
                />
                <ellipse
                  cx="60"
                  cy="36"
                  fill="rgba(247,165,130,0.42)"
                  rx="6.5"
                  ry="20"
                  transform="rotate(270 60 60)"
                />
                <circle cx="60" cy="60" fill="rgba(247,165,130,0.55)" r="11" />
                <circle cx="60" cy="60" fill="rgba(251,210,160,0.75)" r="5.5" />
              </svg>
            </div>
            <div className="home-hero__ornament home-hero__ornament--lotus-2">
              <svg
                aria-hidden="true"
                fill="none"
                viewBox="0 0 80 80"
                xmlns="http://www.w3.org/2000/svg"
              >
                <ellipse
                  cx="40"
                  cy="18"
                  fill="rgba(247,241,232,0.2)"
                  rx="6"
                  ry="17"
                  transform="rotate(0 40 40)"
                />
                <ellipse
                  cx="40"
                  cy="18"
                  fill="rgba(247,241,232,0.2)"
                  rx="6"
                  ry="17"
                  transform="rotate(60 40 40)"
                />
                <ellipse
                  cx="40"
                  cy="18"
                  fill="rgba(247,241,232,0.2)"
                  rx="6"
                  ry="17"
                  transform="rotate(120 40 40)"
                />
                <ellipse
                  cx="40"
                  cy="18"
                  fill="rgba(247,241,232,0.2)"
                  rx="6"
                  ry="17"
                  transform="rotate(180 40 40)"
                />
                <ellipse
                  cx="40"
                  cy="18"
                  fill="rgba(247,241,232,0.2)"
                  rx="6"
                  ry="17"
                  transform="rotate(240 40 40)"
                />
                <ellipse
                  cx="40"
                  cy="18"
                  fill="rgba(247,241,232,0.2)"
                  rx="6"
                  ry="17"
                  transform="rotate(300 40 40)"
                />
                <circle cx="40" cy="40" fill="rgba(247,241,232,0.32)" r="8" />
              </svg>
            </div>
          </div>
        </div>
        <svg
          aria-hidden="true"
          className="home-hero__wave"
          preserveAspectRatio="none"
          viewBox="0 0 1440 140"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            className="home-hero__wave-back"
            d="M0 72C137 101 257 34 401 52C545 70 621 111 777 84C933 57 1036 19 1179 37C1287 51 1368 81 1440 70V140H0Z"
          />
          <path
            className="home-hero__wave-front"
            d="M0 84C131 113 272 45 420 64C568 83 658 122 816 93C974 64 1063 26 1208 43C1314 56 1387 83 1440 78V140H0Z"
          />
        </svg>
      </section>

      <section className="home-section">
        <div className="page-shell__inner">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Truy cập nhanh</p>
            <h2>Điều hướng tới nhóm thông tin quan trọng</h2>
          </div>
          <div className="quick-access-grid" data-reveal-group="true">
            {quickLinks.map((item) => (
              <Link
                className="quick-access-card"
                href={item.href}
                key={`${item.href}-${item.title}`}
              >
                <span className="feature-icon-shell">
                  <FeatureIcon name={item.icon} />
                </span>
                <strong>{item.title}</strong>
                <p>{item.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-section--muted">
        <div className="page-shell__inner about-collage">
          <div className="about-collage__content" data-reveal="block">
            <div className="section-heading">
              <p className="section-heading__eyebrow">Giới thiệu bệnh viện</p>
              <h2>Giữ tinh hoa y học cổ truyền, phát triển trên nền tảng bệnh viện hiện đại</h2>
            </div>
            <p>
              {introPage
                ? getDisplayDescription(
                    introPage.title,
                    introPage.excerptText,
                    introPage.contentText,
                    'Bệnh viện Y học Cổ truyền Nam Định là đơn vị khám chữa bệnh công lập chuyên khoa của tỉnh.',
                  )
                : 'Bệnh viện Y học Cổ truyền Nam Định là đơn vị khám chữa bệnh công lập chuyên khoa của tỉnh.'}
            </p>
            <div className="about-collage__links">
              {introPages.map((page) => (
                <Link href={page.route} key={page.route}>
                  {page.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="about-collage__media">
            {aboutImages.map((image, index) => (
              <div
                className={`about-collage__image about-collage__image--${index + 1}`}
                data-reveal="image"
                key={image.slug}
                style={{ position: 'relative' }}
              >
                {image.featuredMedia ? (
                  <Image
                    alt={image.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    src={image.featuredMedia.sourceUrl}
                  />
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="page-shell__inner">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Mốc son</p>
            <h2>Phần thưởng cao quý và giá trị nền tảng</h2>
          </div>
          <div className="feature-grid feature-grid--three" data-reveal-group="true">
            {milestoneCards.map((card) => (
              <Link className="feature-panel" href={card.href} key={card.href}>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-section--muted">
        <div className="page-shell__inner">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Phương pháp điều trị nổi bật</p>
            <h2>Các nhóm điều trị y học cổ truyền được nhấn mạnh trên giao diện cốt lõi</h2>
          </div>
          <div className="services-grid" data-reveal-group="true">
            {treatmentMethods.map((method) => (
              <Link className="service-card" href="/chuyen-khoa" key={method.title}>
                <div className="service-card__media" style={{ inset: 0, position: 'absolute' }}>
                  <Image
                    alt={method.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    src={method.image}
                    className="service-card__image"
                  />
                </div>
                <div className="service-card__overlay">
                  <div className="service-card__content">
                    <h3 className="service-card__title">{method.title}</h3>
                    <p className="service-card__description">{method.description}</p>
                    <span className="service-card__link">
                      Xem chi tiết <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="page-shell__inner">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Chuyên khoa & phòng ban</p>
            <h2>Cấu trúc đơn vị trọng tâm trong IA mới</h2>
          </div>
          <div className="feature-grid feature-grid--three" data-reveal-group="true">
            {departments.map((department) => (
              <Link
                className="feature-panel feature-panel--service"
                href={department.route}
                key={department.route}
              >
                <span className="feature-icon-shell">
                  <FeatureIcon name="departments" />
                </span>
                <h3>{department.title}</h3>
                <p>{department.minimumContent.slice(0, 3).join(' · ')}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-section--deep cta-band">
        <div className="page-shell__inner cta-band__inner">
          <div className="cta-band__content" data-reveal="block">
            <div className="cta-band__icon-shell">
              <FeatureIcon name="contact" />
            </div>
            <h2>Liên hệ và đặt lịch khám ngay hôm nay</h2>
            <p>Đội ngũ y bác sĩ sẵn sàng tiếp đón và hướng dẫn người bệnh trong giờ hành chính.</p>
          </div>
          <div className="cta-band__actions" data-reveal="block">
            <Link className="button-link button-link--light" href="/lien-he">
              Liên hệ ngay <span aria-hidden="true">→</span>
            </Link>
            <Link
              className="button-link button-link--light button-link--outline"
              href="/chuyen-khoa"
            >
              Khám phá chuyên khoa
            </Link>
          </div>
        </div>
      </section>

      <section className="home-section home-section--deep">
        <div className="page-shell__inner process-section">
          <div className="section-heading section-heading--light">
            <p className="section-heading__eyebrow">Quy trình khám chữa bệnh</p>
            <h2>Flow thông tin cốt lõi cho người bệnh</h2>
          </div>
          <div className="process-grid" data-reveal-group="true">
            {processSteps.map((step, index) => (
              <article className="process-card" key={step}>
                <span className="feature-icon-shell feature-icon-shell--light">
                  <FeatureIcon name="process" />
                </span>
                <strong>Bước {index + 1}</strong>
                <p>{step}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="page-shell__inner">
          <div className="section-heading guide-section__heading">
            <p className="section-heading__eyebrow">Hướng dẫn người bệnh / danh mục giá</p>
            <h2>Những đầu mối cần truy cập nhanh trước khi đến khám</h2>
          </div>

          <div className="guide-section">
            <div className="guide-section__content">
              <div className="feature-grid feature-grid--two guide-section__cards" data-reveal-group="true">
                {guideCards.map((card) => (
                  <Link
                    className="feature-panel guide-section__card"
                    href={card.href}
                    key={card.title}
                  >
                    <span className="feature-icon-shell">
                      <FeatureIcon name={card.icon} />
                    </span>
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </Link>
                ))}
              </div>
            </div>

            <div className="guide-section__aside">
              <div className="guide-highlight">
                <div
                  className="guide-highlight__media"
                  data-reveal="image"
                  style={{ position: 'relative' }}
                >
                  {contactImage ? (
                    <Image
                      alt={contactImage.title ?? 'Không gian bệnh viện'}
                      fill
                      sizes="(max-width: 1024px) 100vw, 34vw"
                      src={contactImage.sourceUrl}
                    />
                  ) : null}
                </div>
                <div className="guide-highlight__card" data-reveal="block">
                  <p className="section-heading__eyebrow">Điểm nhấn</p>
                  <h3>Liên hệ nhanh và tra cứu thông tin công khai</h3>
                  <p>
                    Giai đoạn giao diện cốt lõi ưu tiên làm rõ các đầu mối điều hướng, nội dung công
                    khai và thông tin hỗ trợ người bệnh thay vì dựng booking demo.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-section home-section--muted">
        <div className="page-shell__inner">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Thông tin thuốc / cảnh báo thuốc</p>
            <h2>Nhóm nội dung cần truy cập nhanh khi tra cứu an toàn sử dụng thuốc</h2>
          </div>
          <div className="feature-grid feature-grid--three" data-reveal-group="true">
            {thongTinThuoc.slice(0, 3).map((item) => (
              <Link className="feature-panel" href={item.route} key={item.route}>
                <span className="feature-icon-shell">
                  <FeatureIcon name="drug-info" />
                </span>
                <h3>{item.title}</h3>
                <p>
                  {getDisplayDescription(
                    item.title,
                    item.excerptText,
                    item.contentText,
                    'Bản tin và cảnh báo thuốc của bệnh viện.',
                  )}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-section--muted home-section--full-width">
        <div className="news-hub">
          <div className="page-shell__inner">
            <div className="section-heading">
              <p className="section-heading__eyebrow">
                Tin mới / thông báo / công khai / thông tin thuốc
              </p>
              <h2>Block tin đa nguồn theo IA mới</h2>
            </div>
          </div>
          <div className="news-hub__grid page-shell__inner" data-reveal-group="true">
            {featuredNewsColumns.map((column) => (
              <section className="news-column" key={column.href}>
                <div className="news-column__header">
                  <h3>{column.title}</h3>
                  <Link href={column.href}>Xem tất cả</Link>
                </div>
                <div className="news-column__list">
                  {column.posts.map((post) => (
                    <Link className="news-list-item" href={post.route} key={post.route}>
                      <strong>{post.title}</strong>
                      <span>{formatDate(post.date)}</span>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="page-shell__inner gallery-section">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Thư viện ảnh hoạt động</p>
            <h2>Ảnh thật của bệnh viện cho block hoạt động và nhận diện thương hiệu</h2>
          </div>
          <div data-reveal="block">
            <GallerySlider items={galleryItems} />
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="page-shell__inner faq-section">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Câu hỏi thường gặp</p>
            <h2>Những thông tin người bệnh cần biết trước khi đến khám</h2>
          </div>
          <div className="faq-section__list" data-reveal-group="true">
            {faqItems.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>{item.question}</summary>
                <div className="faq-item__body">
                  <p>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-section--contact">
        <div className="page-shell__inner">
          <div className="section-heading section-heading--light">
            <p className="section-heading__eyebrow">Liên hệ</p>
            <h2>Hỗ trợ người bệnh và đầu mối liên hệ công khai</h2>
            <p>
              {contactPage
                ? getDisplayDescription(
                    contactPage.title,
                    contactPage.excerptText,
                    contactPage.contentText,
                    'Liên hệ với bệnh viện để được hướng dẫn tiếp đón và tra cứu thông tin.',
                  )
                : 'Liên hệ với bệnh viện để được hướng dẫn tiếp đón và tra cứu thông tin.'}
            </p>
          </div>

          <div className="contact-section__grid" data-reveal-group="true">
            <div className="contact-section__form">
              <ContactForm />
            </div>

            <div className="contact-section__map">
              <GoogleMap />
            </div>
          </div>

          <div className="contact-banner__actions" data-reveal="block">
            <Link className="button-link button-link--light" href="/lien-he">
              Xem thông tin liên hệ đầy đủ <span aria-hidden="true">→</span>
            </Link>
            <Link
              className="button-link button-link--light button-link--outline"
              href="/chuyen-khoa"
            >
              Khám phá chuyên khoa
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
