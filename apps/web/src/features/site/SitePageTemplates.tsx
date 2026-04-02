import Link from 'next/link';

import { SectionCard } from '@/components/common/SectionCard';
import { formatFilesize } from '@/lib/content/derived-loaders';
import type { AttachmentItem } from '@/lib/content/derived-types';

type HeroAction = {
  href: string;
  label: string;
};

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  actions?: HeroAction[];
  note?: string;
};

type SummaryItem = {
  href: string;
  title: string;
  description?: string;
  meta?: string;
  badge?: string;
  disabled?: boolean;
};

type SummaryGridProps = {
  title: string;
  items: SummaryItem[];
  emptyMessage: string;
};

type RichContentViewProps = {
  title: string;
  description?: string;
  meta?: string[];
  contentHtml?: string;
  attachments?: AttachmentItem[];
  emptyMessage?: string;
};

export function PageHero({ eyebrow, title, description, actions = [], note }: PageHeroProps) {
  return (
    <section className="page-hero">
      {eyebrow ? <p className="page-hero__eyebrow">{eyebrow}</p> : null}
      <h1>{title}</h1>
      <p className="page-hero__description">{description}</p>
      {actions.length ? (
        <div className="page-hero__actions">
          {actions.map((action) => (
            <Link className="button-link" href={action.href} key={`${action.href}-${action.label}`}>
              {action.label}
            </Link>
          ))}
        </div>
      ) : null}
      {note ? <p className="route-note">{note}</p> : null}
    </section>
  );
}

export function SummaryGrid({ title, items, emptyMessage }: SummaryGridProps) {
  return (
    <SectionCard title={title}>
      {items.length ? (
        <div className="summary-grid">
          {items.map((item) => {
            const content = (
              <>
                <div className="summary-grid__header">
                  <h3>{item.title}</h3>
                  {item.badge ? <span className="content-badge">{item.badge}</span> : null}
                </div>
                {item.meta ? <p className="content-meta">{item.meta}</p> : null}
                {item.description ? <p>{item.description}</p> : null}
              </>
            );

            return item.disabled ? (
              <article className="summary-grid__item" key={`${item.href}-${item.title}`}>
                {content}
              </article>
            ) : (
              <Link className="summary-grid__item" href={item.href} key={`${item.href}-${item.title}`}>
                {content}
              </Link>
            );
          })}
        </div>
      ) : (
        <p>{emptyMessage}</p>
      )}
    </SectionCard>
  );
}

export function RichContentView({
  title,
  description,
  meta = [],
  contentHtml,
  attachments = [],
  emptyMessage = 'Nội dung đang được cập nhật.',
}: RichContentViewProps) {
  return (
    <SectionCard title={title}>
      {description ? <p>{description}</p> : null}
      {meta.length ? (
        <ul className="content-meta-list">
          {meta.map((item) => (
            <li className="content-meta" key={item}>
              {item}
            </li>
          ))}
        </ul>
      ) : null}

      {contentHtml ? (
        <div className="rich-content" dangerouslySetInnerHTML={{ __html: contentHtml }} />
      ) : (
        <p>{emptyMessage}</p>
      )}

      {attachments.length ? (
        <div className="attachment-list">
          <h3>Tệp đính kèm</h3>
          <ul className="attachment-list__items">
            {attachments.map((attachment) => (
              <li key={attachment.url}>
                <a href={attachment.url} rel="noreferrer" target="_blank">
                  <strong>{attachment.title}</strong>
                  <span>
                    {[attachment.assetKind ?? attachment.mimeType, formatFilesize(attachment.filesize)]
                      .filter(Boolean)
                      .join(' · ')}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </SectionCard>
  );
}
