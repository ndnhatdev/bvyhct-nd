import { serializeJsonLd } from '@/lib/seo/json-ld';

type StructuredDataProps = {
  id: string;
  data: Record<string, unknown>;
};

export function StructuredData({ id, data }: StructuredDataProps) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: serializeJsonLd(data),
      }}
    />
  );
}
