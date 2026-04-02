import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Không tìm thấy trang',
  description: 'Trang bạn truy cập không tồn tại trên website Bệnh viện Y học Cổ truyền Nam Định.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="page-shell">
      <div className="page-shell__inner">
        <h1>Không tìm thấy trang</h1>
        <p>Trang bạn tìm không tồn tại hoặc đã được chuyển sang đường dẫn khác.</p>
      </div>
    </main>
  );
}
