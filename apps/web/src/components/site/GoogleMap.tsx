export function GoogleMap() {
  // Google Maps Embed URL for Bệnh viện Y học Cổ truyền Nam Định
  // Address: Số 1 Đường Tuệ Tĩnh, Phường Lộc Hạ, TP Nam Định
  const mapUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.5!2d106.17!3d20.42!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjDCsDI1JzEyLjAiTiAxMDbCsDEwJzEyLjAiRQ!5e0!3m2!1svi!2s!4v1234567890';

  return (
    <div className="contact-map">
      <h3>Bản đồ chỉ đường</h3>
      <div className="contact-map__container">
        <iframe
          src={mapUrl}
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Bản đồ Bệnh viện Y học Cổ truyền Nam Định"
          aria-label="Bản đồ chỉ đường đến Bệnh viện Y học Cổ truyền Nam Định"
        />
      </div>
      <div className="contact-map__info">
        <p>
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=20.4200,106.1700"
            target="_blank"
            rel="noreferrer"
            className="button-link"
          >
            Chỉ đường trên Google Maps
          </a>
        </p>
      </div>
    </div>
  );
}
