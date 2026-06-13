import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const services = [
  { titleKey: 'service1', descKey: 'service1Desc' },
  { titleKey: 'service2', descKey: 'service2Desc' },
  { titleKey: 'service3', descKey: 'service3Desc' },
  { titleKey: 'service4', descKey: 'service4Desc' },
  { titleKey: 'service5', descKey: 'service5Desc' },
  { titleKey: 'service6', descKey: 'service6Desc' },
];

export default function Services() {
  const { t } = useLanguage();
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section style={{ background: '#fff', padding: '80px 32px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#0F2E1E', marginBottom: '32px' }}>{t('servicesTitle')}</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {services.map((svc, i) => {
            const isOpen = openIdx === i;
            return (
              <div
                key={svc.titleKey}
                style={{
                  borderBottom: '1px solid #e5e7eb',
                }}
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '18px 0',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <span style={{ fontSize: '16px', fontWeight: '600', color: '#0F2E1E' }}>{t(svc.titleKey)}</span>
                  <ChevronRight
                    size={18}
                    color="#888"
                    style={{
                      transition: 'transform 0.3s',
                      transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)',
                      flexShrink: 0,
                    }}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p style={{ fontSize: '14px', color: '#555', lineHeight: '1.6', paddingBottom: '18px', margin: 0 }}>
                        {t(svc.descKey)}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
