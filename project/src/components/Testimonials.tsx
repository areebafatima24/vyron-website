import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const testimonials = [
  {
    quoteKey: 'testimonial1Quote',
    nameKey: 'testimonial1Name',
    roleKey: 'testimonial1Role',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80',
  },
  {
    quoteKey: 'testimonial1Quote',
    nameKey: 'testimonial1Name',
    roleKey: 'testimonial1Role',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80',
  },
  {
    quoteKey: 'testimonial1Quote',
    nameKey: 'testimonial1Name',
    roleKey: 'testimonial1Role',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80',
  },
];

export default function Testimonials() {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent((c) => (c + 1) % testimonials.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length), []);

  useEffect(() => {
    const interval = setInterval(next, 4000);
    return () => clearInterval(interval);
  }, [next]);

  return (
    <section style={{ background: '#F8F9FA', padding: '80px 32px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '28px', fontWeight: '700', color: '#0F2E1E', marginBottom: '32px' }}>{t('testimonialsTitle')}</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button
            onClick={prev}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: '#C1F227',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <ChevronLeft size={20} color="#0F2E1E" />
          </button>

          <div style={{ flex: 1, overflow: 'hidden' }}>
            <div
              style={{
                display: 'flex',
                transition: 'transform 0.5s ease',
                transform: `translateX(-${current * 100}%)`,
              }}
            >
              {testimonials.map((item, i) => (
                <div
                  key={i}
                  style={{
                    minWidth: '100%',
                    padding: '0 4px',
                  }}
                >
                  <div
                    style={{
                      background: '#fff',
                      borderRadius: '20px',
                      padding: '32px',
                      boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                    }}
                  >
                    <p style={{ fontSize: '16px', color: '#333', lineHeight: '1.6', fontStyle: 'italic', margin: '0 0 20px' }}>"{t(item.quoteKey)}"</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <img src={item.avatar} alt={t(item.nameKey)} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
                      <div>
                        <p style={{ fontSize: '14px', fontWeight: '600', color: '#0F2E1E', margin: 0 }}>{t(item.nameKey)}</p>
                        <p style={{ fontSize: '13px', color: '#888', margin: '2px 0 0' }}>{t(item.roleKey)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={next}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: '#C1F227',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <ChevronRight size={20} color="#0F2E1E" />
          </button>
        </div>
      </div>
    </section>
  );
}
