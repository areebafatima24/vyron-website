import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';

export default function Mission() {
  const { t } = useLanguage();
  const [readMore, setReadMore] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { label: t('statCropsAnalyzed'), target: 12540, suffix: '+' },
    { label: t('statDiseaseDetections'), target: 3420, suffix: '+' },
    { label: t('statWeatherAdvisories'), target: 8120, suffix: '+' },
    { label: t('statLanguages'), target: 3, suffix: '', text: t('statLanguagesValue') },
  ];

  return (
    <section id="mission" ref={sectionRef} style={{ background: '#fff', padding: '80px 32px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ display: 'flex', gap: '48px' }} className="flex-col md:flex-row">
          <div style={{ flex: '0 0 25%' }}>
            <p style={{ fontSize: '15px', fontWeight: '400', color: '#666', lineHeight: '1.6' }}>{t('missionLeft')}</p>
          </div>
          <div style={{ flex: '1' }}>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 32px)', fontWeight: '700', color: '#0F2E1E', lineHeight: '1.3', margin: '0 0 16px' }}>
              {t('missionRightTitle')}
            </h2>
            <p style={{ fontSize: '15px', fontWeight: '300', color: '#555', lineHeight: '1.7', margin: '0 0 16px' }}>
              {t('missionRightBody')}
            </p>
            <button
              onClick={() => setReadMore(!readMore)}
              style={{
                padding: '8px 24px',
                background: 'transparent',
                color: '#0F2E1E',
                border: '1.5px solid #0F2E1E',
                borderRadius: '999px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
              }}
            >
              {t('missionReadMore')} &rarr;
            </button>
            {readMore && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                style={{ overflow: 'hidden' }}
              >
                <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.7', marginTop: '16px' }}>
                  {t('missionReadMoreContent')}
                </p>
              </motion.div>
            )}
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginTop: '60px' }} className="!grid-cols-2 md:!grid-cols-4">
          {stats.map((stat, i) => (
            <div key={i} style={{ textAlign: 'center', padding: '24px' }}>
              <div style={{ fontSize: '36px', fontWeight: '700', color: '#0F2E1E', marginBottom: '4px' }}>
                {inView ? (stat.text || `${stat.target.toLocaleString()}${stat.suffix}`) : '0'}
              </div>
              <div style={{ fontSize: '13px', fontWeight: '500', color: '#888' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
