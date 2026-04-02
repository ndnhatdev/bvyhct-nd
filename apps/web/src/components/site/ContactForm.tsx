'use client';

import { useState, FormEvent } from 'react';

type FormData = {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<FormStatus>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    // Simulate form submission (replace with actual API call later)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log('Form submitted:', formData);
      setStatus('success');
      setFormData({ fullName: '', email: '', phone: '', subject: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error('Form submission error:', error);
      setStatus('error');
    }
  };

  return (
    <div className="contact-form">
      <h3>Gửi liên hệ</h3>
      <p className="contact-form__intro">
        Quý vị vui lòng điền thông tin vào form dưới đây để gửi liên hệ đến bệnh viện.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="contact-form__grid">
          <div className="contact-form__field">
            <label htmlFor="fullName">
              Họ và tên <span className="required">*</span>
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              placeholder="Nguyễn Văn A"
            />
          </div>

          <div className="contact-form__field">
            <label htmlFor="phone">
              Số điện thoại <span className="required">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="0967.32.1414"
              pattern="[0-9.+\-\s()]{10,}"
            />
          </div>
        </div>

        <div className="contact-form__grid">
          <div className="contact-form__field">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@email.com"
            />
          </div>

          <div className="contact-form__field">
            <label htmlFor="subject">Chủ đề</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Vấn đề cần liên hệ"
            />
          </div>
        </div>

        <div className="contact-form__field">
          <label htmlFor="message">
            Nội dung <span className="required">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            placeholder="Nhập nội dung liên hệ..."
          />
        </div>

        <div className="contact-form__actions">
          <button type="submit" className="button-link" disabled={status === 'submitting'}>
            {status === 'submitting' ? 'Đang gửi...' : 'Gửi liên hệ'}
          </button>
        </div>

        {status === 'success' && (
          <div className="contact-form__message contact-form__message--success">
            ✓ Cảm ơn quý vị đã gửi liên hệ. Bệnh viện sẽ phản hồi trong thời gian sớm nhất.
          </div>
        )}

        {status === 'error' && (
          <div className="contact-form__message contact-form__message--error">
            ✕ Có lỗi xảy ra. Vui lòng thử lại sau.
          </div>
        )}
      </form>
    </div>
  );
}
