import { SectionCard } from '@/components/common/SectionCard';

const scaffoldItems = [
  'Tạo apps/web với Next.js App Router + TypeScript',
  'Thiết lập linting và formatting baseline',
  'Thiết lập src/app, src/components, src/features, src/lib/content, src/lib/seo, src/styles',
  'Thiết lập public/media, public/icons, public/motifs',
  'Giữ template/ là reference và data/derived là content layer',
];

export function ScaffoldOverview() {
  return (
    <div className="page-shell__inner scaffold-overview">
      <SectionCard title="Scaffold 2.5 đã được khởi tạo">
        <p>
          Ứng dụng này mới ở mức khung kỹ thuật. Các route nội dung, SEO layer và UI thật sẽ được
          dựng ở các checklist tiếp theo.
        </p>
      </SectionCard>

      <SectionCard title="Những gì đã có ngay bây giờ">
        <ul className="scaffold-list">
          {scaffoldItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </SectionCard>

      <SectionCard title="Boundary đang áp dụng">
        <ul className="scaffold-list">
          <li>App runtime sẽ đọc từ data/derived ở các bước tiếp theo.</li>
          <li>Raw crawl trong benhvienyhoccotruyennd.com vẫn được giữ nguyên.</li>
          <li>Template Medipro chỉ là lớp tham chiếu, không phải source production.</li>
        </ul>
      </SectionCard>
    </div>
  );
}
