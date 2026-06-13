import { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ onSignUp, signedUpName }: { onSignUp: () => void; signedUpName: string }) {
  const { lang, setLang, t } = useLanguage();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setDropdownOpen(false);
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const navLinks = [
    { label: t('navHome'), href: '#home' },
    { label: t('navCropDiagnostics'), href: '#crop-diagnostics', hasDropdown: true },
    { label: t('navExpertChat'), href: '#expert-chat' },
    { label: t('navWeather'), href: '#weather' },
    { label: t('navAboutUs'), href: '#mission' },
  ];

  const dropdownItems = [
    { label: t('navSoilAnalysis'), key: 'soilAnalysis' },
    { label: t('navPestDetection'), key: 'pestDetection' },
    { label: t('navYieldPrediction'), key: 'yieldPrediction' },
    { label: t('navDiseaseMapping'), key: 'diseaseMapping' },
  ];

  const languages: { code: 'en' | 'hi' | 'te'; flag: string; label: string }[] = [
    { code: 'en', flag: '🇬🇧', label: 'English' },
    { code: 'hi', flag: '🇮🇳', label: 'हिंदी' },
    { code: 'te', flag: '🇮🇳', label: 'తెలుగు' },
  ];


  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          background: 'rgba(15, 46, 30, 0.92)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(193, 242, 39, 0.15)',
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          padding: '0 32px',
        }}
      >
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" className="hover:animate-spin" style={{ animationDuration: '3s' }}>
            <rect width="36" height="36" rx="8" fill="#0F2E1E" />
            <path d="M18 6L26 12V24L18 30L10 24V12L18 6Z" stroke="#C1F227" strokeWidth="1.5" fill="none" />
            <path d="M18 10L22 13V23L18 26L14 23V13L18 10Z" fill="rgba(193,242,39,0.15)" stroke="#C1F227" strokeWidth="0.8" />
            <path d="M18 10V26M14 13L22 23M22 13L14 23" stroke="#C1F227" strokeWidth="0.5" opacity="0.6" />
            <circle cx="18" cy="14" r="1.5" fill="#C1F227" />
            <circle cx="14" cy="18" r="1" fill="#C1F227" opacity="0.7" />
            <circle cx="22" cy="18" r="1" fill="#C1F227" opacity="0.7" />
            <path d="M15 11C17 10 19 10 21 11" stroke="#C1F227" strokeWidth="0.6" opacity="0.5" />
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.2' }}>
            <span style={{ fontSize: '11px', fontWeight: '600', color: '#ffffff', letterSpacing: '0.01em', whiteSpace: 'nowrap' }}>
              Virtual Agricultural Yield &amp; Environmental
            </span>
            <span style={{ fontSize: '11px', fontWeight: '600', color: '#ffffff', letterSpacing: '0.01em', whiteSpace: 'nowrap' }}>
              Response Optimization Network
            </span>
          </div>
        </div>

        {/* Center nav */}
        <nav className="hidden lg:flex items-center gap-7 flex-1 justify-center" style={{ whiteSpace: 'nowrap' }}>
          {navLinks.map((link) =>
            link.hasDropdown ? (
              <div key={link.href} ref={dropdownRef} style={{ position: 'relative' }}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-1 text-white/90 hover:text-white transition-colors"
                  style={{ fontSize: '13px', fontWeight: '500', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  {link.label}
                  <ChevronDown size={14} className={`transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.15 }}
                      style={{
                        position: 'absolute',
                        top: '100%',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        marginTop: '8px',
                        background: 'rgba(15,46,30,0.95)',
                        backdropFilter: 'blur(16px)',
                        border: '1px solid rgba(193,242,39,0.15)',
                        borderRadius: '12px',
                        padding: '8px',
                        minWidth: '180px',
                        zIndex: 100,
                      }}
                    >
                      {dropdownItems.map((item) => (
                        <button
                          key={item.key}
                          onClick={() => setDropdownOpen(false)}
                          style={{
                            display: 'block',
                            width: '100%',
                            textAlign: 'left',
                            padding: '8px 12px',
                            color: '#fff',
                            fontSize: '13px',
                            background: 'none',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(193,242,39,0.1)')}
                          onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}
                        >
                          {item.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="text-white/90 hover:text-white transition-colors"
                style={{ fontSize: '13px', fontWeight: '500', textDecoration: 'none' }}
              >
                {link.label}
              </a>
            )
          )}
        </nav>

        {/* Right side */}
        <div className="hidden lg:flex items-center gap-3" style={{ flexShrink: 0, whiteSpace: 'nowrap' }}>
          <div ref={langRef} style={{ position: 'relative' }}>
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1.5 text-white/90 hover:text-white transition-colors"
              style={{ fontSize: '13px', fontWeight: '500', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              <Globe size={15} />
              {languages.find((l) => l.code === lang)?.label}
              <ChevronDown size={14} className={`transition-transform ${langOpen ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    position: 'absolute',
                    top: '100%',
                    right: 0,
                    marginTop: '8px',
                    background: 'rgba(15,46,30,0.95)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(193,242,39,0.15)',
                    borderRadius: '12px',
                    padding: '8px',
                    minWidth: '150px',
                    zIndex: 100,
                  }}
                >
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => { setLang(l.code); setLangOpen(false); }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        width: '100%',
                        padding: '8px 12px',
                        color: lang === l.code ? '#C1F227' : '#fff',
                        fontSize: '13px',
                        fontWeight: lang === l.code ? '600' : '400',
                        background: 'none',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(193,242,39,0.1)')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}
                    >
                      <span>{l.flag}</span>
                      {l.label}
                      {lang === l.code && <span style={{ marginLeft: 'auto' }}>&#10003;</span>}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {signedUpName ? (
            <div
              style={{
                padding: '6px 16px',
                background: 'rgba(193,242,39,0.15)',
                border: '1px solid rgba(193,242,39,0.3)',
                borderRadius: '999px',
                color: '#C1F227',
                fontSize: '13px',
                fontWeight: '600',
              }}
            >
              {signedUpName}
            </div>
          ) : (
            <button
              onClick={onSignUp}
              style={{
                padding: '7px 20px',
                background: '#0F2E1E',
                border: '1px solid rgba(193,242,39,0.4)',
                borderRadius: '999px',
                color: '#C1F227',
                fontSize: '13px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#C1F227'; e.currentTarget.style.color = '#0F2E1E'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = '#0F2E1E'; e.currentTarget.style.color = '#C1F227'; }}
            >
              {t('navSignUp')} &rarr;
            </button>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden ml-auto text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: 'fixed',
              top: '64px',
              left: 0,
              right: 0,
              background: 'rgba(15,46,30,0.97)',
              backdropFilter: 'blur(16px)',
              padding: '16px 24px',
              zIndex: 999,
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                style={{ display: 'block', padding: '12px 0', color: '#fff', fontSize: '15px', fontWeight: '500', textDecoration: 'none', borderBottom: '1px solid rgba(255,255,255,0.1)' }}
              >
                {link.label}
              </a>
            ))}
            <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => { setLang(l.code); setMobileOpen(false); }}
                  style={{
                    padding: '6px 12px',
                    background: lang === l.code ? 'rgba(193,242,39,0.2)' : 'none',
                    border: `1px solid ${lang === l.code ? 'rgba(193,242,39,0.4)' : 'rgba(255,255,255,0.2)'}`,
                    borderRadius: '8px',
                    color: lang === l.code ? '#C1F227' : '#fff',
                    fontSize: '13px',
                    cursor: 'pointer',
                  }}
                >
                  {l.flag} {l.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </>
  );
}

export function SignUpModalExternal({ open, onClose, onDone }: { open: boolean; onClose: () => void; onDone: (name: string) => void }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [success, setSuccess] = useState(false);
  const { t } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) return;
    setSuccess(true);
    setTimeout(() => {
      onClose();
      setSuccess(false);
      const savedName = name;
      setName('');
      setEmail('');
      setPassword('');
      onDone(savedName);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{ position: 'fixed', inset: 0, zIndex: 2000, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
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
              maxWidth: '420px',
              position: 'relative',
            }}
          >
            <button onClick={onClose} style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer', color: '#666' }}>&#10005;</button>
            {success ? (
              <div style={{ textAlign: 'center', padding: '24px 0' }}>
                <div style={{ fontSize: '48px', color: '#22C55E', marginBottom: '16px' }}>&#10003;</div>
                <p style={{ fontSize: '16px', fontWeight: '600', color: '#0F2E1E' }}>{t('signUpSuccess')}</p>
              </div>
            ) : (
              <>
                <h3 style={{ fontSize: '20px', fontWeight: '700', color: '#0F2E1E', marginBottom: '4px' }}>{t('signUpTitle')}</h3>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t('signUpNamePlaceholder')}
                    required
                    style={{ padding: '12px 16px', borderRadius: '10px', border: '1px solid #ddd', fontSize: '14px', outline: 'none' }}
                  />
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t('signUpEmailPlaceholder')}
                    type="email"
                    required
                    style={{ padding: '12px 16px', borderRadius: '10px', border: '1px solid #ddd', fontSize: '14px', outline: 'none' }}
                  />
                  <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t('signUpPasswordPlaceholder')}
                    type="password"
                    required
                    style={{ padding: '12px 16px', borderRadius: '10px', border: '1px solid #ddd', fontSize: '14px', outline: 'none' }}
                  />
                  <button
                    type="submit"
                    style={{
                      padding: '12px',
                      background: '#C1F227',
                      color: '#0F2E1E',
                      border: 'none',
                      borderRadius: '10px',
                      fontSize: '15px',
                      fontWeight: '600',
                      cursor: 'pointer',
                    }}
                  >
                    {t('signUpButton')}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
