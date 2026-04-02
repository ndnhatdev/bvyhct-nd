import Image from 'next/image';
import Link from 'next/link';

import { SITE_LOGO_HEIGHT, SITE_LOGO_PATH, SITE_LOGO_WIDTH } from '@/lib/brand';
import { getNavigation, getOrganizationContact, getSiteConfig } from '@/lib/content/derived-loaders';

export async function SiteHeader() {
  const [navigation, siteConfig, contact] = await Promise.all([
    getNavigation(),
    getSiteConfig(),
    getOrganizationContact(),
  ]);

  return (
    <header className="site-header">
      <div className="site-header__utility">
        <div className="site-header__utility-inner">
          <p>{siteConfig.site.name}</p>
          <div className="site-header__utility-links">
            {contact.telephone ? <a href={`tel:${contact.telephone}`}>Hotline: {contact.telephone}</a> : null}
            {contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : null}
          </div>
        </div>
      </div>

      <div className="site-header__main">
        <div className="site-header__main-inner">
          <Link aria-label={siteConfig.site.name} className="site-wordmark" href="/">
            <span className="site-wordmark__logo">
              <Image
                alt={siteConfig.site.name}
                height={SITE_LOGO_HEIGHT}
                priority
                src={SITE_LOGO_PATH}
                width={SITE_LOGO_WIDTH}
              />
            </span>
          </Link>

          <nav aria-label="Điều hướng chính" className="site-nav">
            <ul className="site-nav__list">
              {navigation.items.map((item) => (
                <li className="site-nav__item" key={item.href}>
                  <Link 
                    className={item.href === '/lien-he' ? 'site-nav__cta' : undefined} 
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                  {item.children?.length ? (
                    <div className="site-nav__submenu" role="menu">
                      {item.children.map((child) => (
                        <Link 
                          href={child.href} 
                          key={child.href}
                          role="menuitem"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </nav>

          <details className="site-nav-mobile">
            <summary>Menu</summary>
            <div className="site-nav-mobile__panel">
              {navigation.items.map((item) => (
                <div className="site-nav-mobile__group" key={`mobile-${item.href}`}>
                  <Link href={item.href}>{item.label}</Link>
                  {item.children?.length ? (
                    <div className="site-nav-mobile__children">
                      {item.children.map((child) => (
                        <Link href={child.href} key={child.href}>
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
