import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const videoCards = [
  {
    id: 1,
    titleKey: 'videoBreeding',
    subtitleKey: 'videoBreedingSub',
    thumbnail: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=600&fit=crop',
    videoSrc: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  },
  {
    id: 2,
    titleKey: 'videoOrganic',
    subtitleKey: 'videoOrganicSub',
    thumbnail: 'https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?w=600&fit=crop',
    videoSrc: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  },
  {
    id: 3,
    titleKey: 'videoGreenhouse',
    subtitleKey: 'videoGreenhouseSub',
    thumbnail: 'https://images.unsplash.com/photo-1585664811087-47f65abbad64?w=600&fit=crop',
    videoSrc: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
  },
];

export default function VideoCards() {
  const { t } = useLanguage();
  const [selectedCard, setSelectedCard] = useState<typeof videoCards[0] | null>(null);
  const [learnMoreOpen, setLearnMoreOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const cleanupVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      videoRef.current.src = '';
      videoRef.current.load();
    }
  };

  const closeCard = () => {
    cleanupVideo();
    setSelectedCard(null);
    setLearnMoreOpen(false);
  };

  useEffect(() => {
    return () => cleanupVideo();
  }, []);

  return (
    <>
      <div style={{ marginTop: '-60px', position: 'relative', zIndex: 2, maxWidth: '1280px', marginLeft: 'auto', marginRight: 'auto', padding: '0 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }} className="!grid-cols-1 sm:!grid-cols-3">
          {videoCards.map((card) => (
            <motion.div
              key={card.id}
              whileHover={{ scale: 1.03 }}
              onClick={() => setSelectedCard(card)}
              style={{
                position: 'relative',
                borderRadius: '16px',
                overflow: 'hidden',
                cursor: 'pointer',
                aspectRatio: '16/10',
                boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
              }}
            >
              <img src={card.thumbnail} alt={t(card.titleKey)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)' }} />
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '48px',
                  height: '48px',
                  background: '#C1F227',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Play size={22} fill="#0F2E1E" color="#0F2E1E" />
              </div>
              <div style={{ position: 'absolute', bottom: '16px', left: '16px', color: '#fff' }}>
                <p style={{ fontWeight: '600', fontSize: '16px', margin: 0 }}>{t(card.titleKey)}</p>
                <p style={{ fontSize: '13px', opacity: 0.8, margin: '2px 0 0' }}>{t(card.subtitleKey)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, zIndex: 4000, background: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onClick={closeCard}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '80vw',
                maxWidth: '900px',
                background: '#111',
                borderRadius: '16px',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <button
                onClick={closeCard}
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  zIndex: 10,
                  background: 'rgba(255,255,255,0.15)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  color: '#fff',
                  fontSize: '18px',
                  cursor: 'pointer',
                }}
              >
                &#10005;
              </button>
              <video
                ref={videoRef}
                autoPlay
                controls
                playsInline
                style={{ width: '100%', height: '480px', objectFit: 'cover', display: 'block', backgroundColor: '#000' }}
              >
                <source src={selectedCard.videoSrc} type="video/mp4" />
              </video>
              <div style={{ padding: '20px' }}>
                <h3 style={{ color: '#fff', margin: '0 0 4px', fontSize: '18px', fontWeight: '600' }}>{t(selectedCard.titleKey)}</h3>
                <p style={{ color: '#aaa', margin: '0', fontSize: '14px' }}>{t(selectedCard.subtitleKey)}</p>
                <button
                  onClick={() => setLearnMoreOpen(!learnMoreOpen)}
                  style={{
                    marginTop: '12px',
                    padding: '8px 20px',
                    background: 'transparent',
                    color: '#C1F227',
                    border: '1px solid rgba(193,242,39,0.4)',
                    borderRadius: '999px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer',
                  }}
                >
                  {t('videoLearnMore')} &rarr;
                </button>
                <AnimatePresence>
                  {learnMoreOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p style={{ color: '#ccc', fontSize: '14px', lineHeight: '1.6', marginTop: '12px' }}>
                        {t(selectedCard.titleKey)} involves advanced agronomic techniques integrating precision monitoring, resource optimization, and sustainable management practices. Our platform provides real-time analytics and expert guidance to maximize yield while maintaining ecological balance across diverse agro-climatic zones.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
