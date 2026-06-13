import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import { ChevronRight } from 'lucide-react';

export default function Hero() {
  const { t } = useLanguage();
  const [signInLoading, setSignInLoading] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [demoTab, setDemoTab] = useState<'video' | 'panorama'>('video');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setSignInLoading(true);
    setTimeout(() => {
      setSignInLoading(false);
      setSignedIn(true);
    }, 2000);
  };

  const badges = [t('badgeCropDiagnostics'), t('badgeWeatherIntel'), t('badgeMultilingual'), t('badgeFarmHealth')];

  return (
    <>
      <section id="home" style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}>
        {/* Background */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(to bottom, rgba(15,46,30,0.3) 0%, rgba(0,0,0,0.15) 40%, rgba(244,249,246,0) 70%, #F4F9F6 100%), url('/image.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center center',
            backgroundRepeat: 'no-repeat',
          }}
        />

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', minHeight: '100vh', paddingTop: '64px' }}>
          <div style={{ display: 'flex', width: '100%', maxWidth: '1280px', margin: '0 auto', padding: '0 32px', gap: '32px' }} className="flex-col lg:flex-row">
            {/* Left 60% */}
            <div style={{ flex: '1 1 60%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '40px 0' }}>
              <span
                style={{
                  display: 'inline-block',
                  fontSize: '11px',
                  fontWeight: '600',
                  letterSpacing: '0.12em',
                  color: 'rgba(255,255,255,0.7)',
                  marginBottom: '16px',
                  textTransform: 'uppercase',
                }}
              >
                {t('heroTag')}
              </span>
              <h1 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: '700', lineHeight: '1.1', color: '#ffffff', margin: '0 0 8px' }}>
                {t('heroH1Line1')}
              </h1>
              <h1 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: '700', lineHeight: '1.1', color: '#ffffff', margin: '0 0 20px' }}>
                {t('heroH1Line2')}
              </h1>
              <p style={{ fontSize: '16px', fontWeight: '300', color: 'rgba(255,255,255,0.8)', lineHeight: '1.6', maxWidth: '540px', margin: '0 0 24px' }}>
                {t('heroBody')}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
                {badges.map((b) => (
                  <span
                    key={b}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '6px 14px',
                      background: 'rgba(244,249,246,0.15)',
                      backdropFilter: 'blur(8px)',
                      borderRadius: '999px',
                      fontSize: '13px',
                      fontWeight: '500',
                      color: '#fff',
                    }}
                  >
                    <span style={{ color: '#22C55E' }}>&#10003;</span> {b}
                  </span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <a
                  href="#crop-diagnostics"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '12px 32px',
                    background: '#C1F227',
                    color: '#0F2E1E',
                    borderRadius: '999px',
                    fontSize: '15px',
                    fontWeight: '600',
                    textDecoration: 'none',
                    transition: 'transform 0.2s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
                >
                  {t('ctaExplore')} <ChevronRight size={16} />
                </a>
                <button
                  onClick={() => setDemoOpen(true)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '12px 32px',
                    background: 'transparent',
                    color: '#fff',
                    border: '1.5px solid rgba(255,255,255,0.4)',
                    borderRadius: '999px',
                    fontSize: '15px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#fff'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'; }}
                >
                  {t('ctaWatchDemo')} <ChevronRight size={16} />
                </button>
              </div>
            </div>

            {/* Right 40% — Auth Card */}
            <div style={{ flex: '1 1 40%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 0' }}>
              <div
                style={{
                  backdropFilter: 'blur(24px)',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '20px',
                  padding: '32px',
                  width: '100%',
                  maxWidth: '380px',
                  boxShadow: '0 25px 50px rgba(0,0,0,0.3)',
                }}
              >
                <h3 style={{ fontSize: '20px', fontWeight: '700', color: '#fff', margin: '0 0 4px' }}>{t('authTitle')}</h3>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', margin: '0 0 20px' }}>{t('authSubtitle')}</p>
                {signedIn ? (
                  <div style={{ textAlign: 'center', padding: '20px 0' }}>
                    <div style={{ fontSize: '36px', color: '#C1F227', marginBottom: '12px' }}>&#10003;</div>
                    <p style={{ color: '#fff', fontSize: '14px' }}>Connected</p>
                  </div>
                ) : (
                  <form onSubmit={handleSignIn} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <input
                      placeholder={t('authEmailPlaceholder')}
                      required
                      style={{
                        padding: '12px 16px',
                        background: 'rgba(0,0,0,0.2)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '10px',
                        color: '#fff',
                        fontSize: '14px',
                        outline: 'none',
                        transition: 'border-color 0.2s',
                      }}
                      onFocus={(e) => (e.target.style.borderColor = 'rgba(193,242,39,0.5)')}
                      onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                    />
                    <input
                      placeholder={t('authPasswordPlaceholder')}
                      type="password"
                      required
                      style={{
                        padding: '12px 16px',
                        background: 'rgba(0,0,0,0.2)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '10px',
                        color: '#fff',
                        fontSize: '14px',
                        outline: 'none',
                        transition: 'border-color 0.2s',
                      }}
                      onFocus={(e) => (e.target.style.borderColor = 'rgba(193,242,39,0.5)')}
                      onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                    />
                    <button
                      type="submit"
                      disabled={signInLoading}
                      style={{
                        padding: '12px',
                        background: signInLoading ? 'rgba(193,242,39,0.5)' : '#C1F227',
                        color: '#0F2E1E',
                        border: 'none',
                        borderRadius: '10px',
                        fontSize: '15px',
                        fontWeight: '600',
                        cursor: signInLoading ? 'wait' : 'pointer',
                      }}
                    >
                      {signInLoading ? t('authConnecting') : t('authSignIn')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSignedIn(true)}
                      style={{
                        padding: '12px',
                        background: 'transparent',
                        color: '#fff',
                        border: '1.5px solid rgba(255,255,255,0.3)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        fontWeight: '500',
                        cursor: 'pointer',
                      }}
                    >
                      {t('authGuest')}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Modal */}
      <AnimatePresence>
        {demoOpen && <DemoModal onClose={() => { setDemoOpen(false); setDemoTab('video'); }} tab={demoTab} setTab={setDemoTab} />}
      </AnimatePresence>
    </>
  );
}

function DemoModal({ onClose, tab, setTab }: { onClose: () => void; tab: 'video' | 'panorama'; setTab: (t: 'video' | 'panorama') => void }) {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    return () => {
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
        videoRef.current.src = '';
        videoRef.current.load();
      }
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{ position: 'fixed', inset: 0, zIndex: 3000, background: 'rgba(0,0,0,0.9)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
    >
      <button
        onClick={onClose}
        style={{ position: 'absolute', top: '20px', right: '20px', background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%', width: '40px', height: '40px', color: '#fff', fontSize: '18px', cursor: 'pointer', zIndex: 10 }}
      >
        &#10005;
      </button>

      <div style={{ width: '90vw', maxWidth: '1000px', height: '70vh', position: 'relative', borderRadius: '16px', overflow: 'hidden' }}>
        <AnimatePresence mode="wait">
          {tab === 'video' ? (
            <motion.div key="video" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ width: '100%', height: '100%' }}>
              <video
                ref={videoRef}
                autoPlay
                controls
                playsInline
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px', backgroundColor: '#000', display: 'block' }}
              >
                <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" type="video/mp4" />
              </video>
            </motion.div>
          ) : (
            <motion.div key="panorama" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ width: '100%', height: '100%' }}>
              <PanoramaView />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
        <button
          onClick={() => setTab('video')}
          style={{
            padding: '10px 24px',
            background: tab === 'video' ? '#C1F227' : 'rgba(255,255,255,0.1)',
            color: tab === 'video' ? '#0F2E1E' : '#fff',
            border: tab === 'video' ? 'none' : '1px solid rgba(255,255,255,0.3)',
            borderRadius: '999px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
          }}
        >
          {t('demoVideoTour')}
        </button>
        <button
          onClick={() => setTab('panorama')}
          style={{
            padding: '10px 24px',
            background: tab === 'panorama' ? '#C1F227' : 'rgba(255,255,255,0.1)',
            color: tab === 'panorama' ? '#0F2E1E' : '#fff',
            border: tab === 'panorama' ? 'none' : '1px solid rgba(255,255,255,0.3)',
            borderRadius: '999px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
          }}
        >
          {t('demo360Panorama')}
        </button>
      </div>
    </motion.div>
  );
}

function PanoramaView() {
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [offsetX, setOffsetX] = useState(0);
  const [currentX, setCurrentX] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.clientX - currentX);
  }, [currentX]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    const containerW = containerRef.current?.offsetWidth || 800;
    const maxOffset = -(containerW * 2.5 - containerW);
    let newX = e.clientX - startX;
    newX = Math.min(0, Math.max(maxOffset, newX));
    setOffsetX(newX);
    setCurrentX(newX);
  }, [isDragging, startX]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX - currentX);
  }, [currentX]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging) return;
    const containerW = containerRef.current?.offsetWidth || 800;
    const maxOffset = -(containerW * 2.5 - containerW);
    let newX = e.touches[0].clientX - startX;
    newX = Math.min(0, Math.max(maxOffset, newX));
    setOffsetX(newX);
    setCurrentX(newX);
  }, [isDragging, startX]);

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ width: '100%', height: '100%', overflow: 'hidden', position: 'relative', borderRadius: '12px', cursor: isDragging ? 'grabbing' : 'grab' }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <img
        src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=4000&fit=crop"
        alt="Farm panorama"
        draggable={false}
        style={{
          width: '250%',
          height: '100%',
          objectFit: 'cover',
          transform: `translateX(${offsetX}px)`,
          transition: isDragging ? 'none' : 'transform 0.1s ease-out',
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          color: '#C1F227',
          fontSize: '14px',
          fontWeight: '600',
          textShadow: '0 1px 4px rgba(0,0,0,0.6)',
        }}
      >
        &larr; {t('demoDragHint')} &rarr;
      </div>
    </div>
  );
}
