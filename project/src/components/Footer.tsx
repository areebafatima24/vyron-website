import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, Linkedin } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterEmail('');
    setSubscribed(true);
  };

  return (
    <>
      <footer id="contact" style={{ background: '#F4F9F6', borderTop: '1px solid rgba(34,197,94,0.2)', padding: '60px 32px 24px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '40px' }} className="!grid-cols-1 md:!grid-cols-3">
            {/* Left */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
                  <rect width="36" height="36" rx="8" fill="#0F2E1E" />
                  <path d="M18 6L26 12V24L18 30L10 24V12L18 6Z" stroke="#C1F227" strokeWidth="1.5" fill="none" />
                  <path d="M18 10L22 13V23L18 26L14 23V13L18 10Z" fill="rgba(193,242,39,0.15)" stroke="#C1F227" strokeWidth="0.8" />
                  <circle cx="18" cy="14" r="1.5" fill="#C1F227" />
                </svg>
                <div>
                  <p style={{ fontSize: '11px', fontWeight: '600', color: '#0F2E1E', margin: 0, lineHeight: '1.2' }}>Virtual Agricultural Yield &amp; Environmental</p>
                  <p style={{ fontSize: '11px', fontWeight: '600', color: '#0F2E1E', margin: 0, lineHeight: '1.2' }}>Response Optimization Network</p>
                </div>
              </div>
              <p style={{ fontSize: '13px', color: '#666', lineHeight: '1.5', margin: '8px 0 0' }}>{t('footerTagline')}</p>
            </div>

            {/* Center — Links */}
            <div>
              <p style={{ fontSize: '14px', fontWeight: '600', color: '#0F2E1E', marginBottom: '12px' }}>Quick Links</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <a href="#mission" style={{ fontSize: '14px', color: '#555', textDecoration: 'none' }}>{t('footerAboutUs')}</a>
                <button onClick={() => setPrivacyOpen(true)} style={{ fontSize: '14px', color: '#555', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', padding: 0 }}>{t('footerPrivacy')}</button>
                <button onClick={() => setTermsOpen(true)} style={{ fontSize: '14px', color: '#555', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', padding: 0 }}>{t('footerTerms')}</button>
                <a href="#contact" style={{ fontSize: '14px', color: '#555', textDecoration: 'none' }}>{t('footerContact')}</a>
              </div>
            </div>

            {/* Right */}
            <div>
              <p style={{ fontSize: '14px', fontWeight: '600', color: '#0F2E1E', marginBottom: '12px' }}>{t('footerContact')}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                <a href="tel:+919849576581" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#555', textDecoration: 'none' }}>
                  <Phone size={14} /> {t('footerPhone')}
                </a>
                <a href="mailto:areebafatima720@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#555', textDecoration: 'none' }}>
                  <Mail size={14} /> {t('footerEmail')}
                </a>
              </div>
              <a
                href="https://www.linkedin.com/in/areeba-fatima"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', color: '#666', textDecoration: 'none', marginBottom: '16px' }}
              >
                <Linkedin size={16} color="#666" /> {t('footerDevelopedBy')}
              </a>

              {/* Newsletter */}
              <p style={{ fontSize: '13px', fontWeight: '500', color: '#0F2E1E', marginBottom: '8px' }}>Newsletter</p>
              {subscribed ? (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontSize: '13px', color: '#22C55E', margin: 0 }}>
                  {t('footerSubscribed')}
                </motion.p>
              ) : (
                <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '6px' }}>
                  <input
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder={t('footerNewsletterPlaceholder')}
                    type="email"
                    required
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      borderRadius: '8px',
                      border: '1px solid #ddd',
                      fontSize: '13px',
                      outline: 'none',
                    }}
                  />
                  <button
                    type="submit"
                    style={{
                      padding: '8px 16px',
                      background: '#C1F227',
                      color: '#0F2E1E',
                      border: 'none',
                      borderRadius: '8px',
                      fontSize: '13px',
                      fontWeight: '600',
                      cursor: 'pointer',
                    }}
                  >
                    {t('footerSubscribe')}
                  </button>
                </form>
              )}
            </div>
          </div>

          <div style={{ marginTop: '40px', paddingTop: '20px', borderTop: '1px solid #e5e7eb', textAlign: 'center' }}>
            <p style={{ fontSize: '13px', color: '#999', margin: 0 }}>&copy; {t('footerCopyright')}</p>
          </div>
        </div>
      </footer>

      {/* Privacy Modal */}
      <LegalModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} title={t('privacyTitle')} content={t('privacyContent')} />

      {/* Terms Modal */}
      <LegalModal open={termsOpen} onClose={() => setTermsOpen(false)} title={t('termsTitle')} content={t('termsContent')} />
    </>
  );
}

function LegalModal({ open, onClose, title, content }: { open: boolean; onClose: () => void; title: string; content: string }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{ position: 'fixed', inset: 0, zIndex: 5000, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#fff',
              borderRadius: '20px',
              padding: '32px',
              width: '90%',
              maxWidth: '600px',
              maxHeight: '80vh',
              overflowY: 'auto',
              position: 'relative',
            }}
          >
            <button
              onClick={onClose}
              style={{ position: 'absolute', top: '16px', right: '16px', border: 'none', fontSize: '16px', cursor: 'pointer', color: '#666', padding: '4px 12px', borderRadius: '8px', background: '#f3f4f6' }}
            >
              Close Document
            </button>
            <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#0F2E1E', marginBottom: '16px', marginTop: 0 }}>{title}</h2>
            <div style={{ whiteSpace: 'pre-wrap', fontSize: '14px', color: '#555', lineHeight: '1.7' }}>{content}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
