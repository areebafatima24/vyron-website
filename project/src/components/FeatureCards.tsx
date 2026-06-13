import { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Upload, MessageSquare, CloudSun, ChevronRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function FeatureCards() {
  return (
    <section id="crop-diagnostics" style={{ background: '#fff', padding: '80px 32px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }} className="!grid-cols-1 md:!grid-cols-3">
          <CropDiagnosticsCard />
          <WeatherCard />
          <ExpertChatCard />
        </div>
      </div>
    </section>
  );
}

function CropDiagnosticsCard() {
  const { t } = useLanguage();
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [diagnosis, setDiagnosis] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setUploadedImage(ev.target?.result as string);
      setScanning(true);
      setDiagnosis(false);
      setTimeout(() => {
        setScanning(false);
        setDiagnosis(true);
      }, 1200);
    };
    reader.readAsDataURL(file);
  }, []);

  const reset = () => {
    setUploadedImage(null);
    setScanning(false);
    setDiagnosis(false);
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <div style={{ background: '#F4F9F6', borderRadius: '20px', padding: '28px', minHeight: '380px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <Upload size={20} color="#0F2E1E" />
        <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0F2E1E', margin: 0 }}>{t('featureDiagnostics')}</h3>
      </div>
      <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.5', margin: '0 0 16px' }}>{t('featureDiagnosticsDesc')}</p>

      {!uploadedImage && !diagnosis && (
        <div
          onClick={() => fileRef.current?.click()}
          style={{
            border: '2px dashed #ccc',
            borderRadius: '14px',
            padding: '32px',
            textAlign: 'center',
            cursor: 'pointer',
            background: '#fff',
            transition: 'border-color 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#C1F227')}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#ccc')}
        >
          <Upload size={28} color="#aaa" style={{ marginBottom: '8px' }} />
          <p style={{ fontSize: '14px', color: '#888', margin: 0 }}>{t('featureUploadZone')}</p>
        </div>
      )}
      <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} />

      {uploadedImage && scanning && (
        <div style={{ position: 'relative', borderRadius: '14px', overflow: 'hidden' }}>
          <img src={uploadedImage} alt="Uploaded crop" style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: '80%', height: '4px', background: 'rgba(255,255,255,0.2)', borderRadius: '2px', overflow: 'hidden' }}>
              <div className="animate-scan-bar" style={{ width: '40%', height: '100%', background: '#C1F227', borderRadius: '2px' }} />
            </div>
            <p style={{ color: '#fff', fontSize: '13px', marginTop: '10px', fontWeight: '500' }}>{t('featureScanning')}</p>
          </div>
        </div>
      )}

      {diagnosis && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          {uploadedImage && (
            <img src={uploadedImage} alt="Crop" style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '12px', marginBottom: '12px' }} />
          )}
          <div style={{ background: '#fff', borderRadius: '12px', padding: '16px' }}>
            {[
              { label: t('featureSubject'), value: t('featureSubjectValue') },
              { label: t('featurePathogen'), value: t('featurePathogenValue') },
              { label: t('featureConfidence'), value: t('featureConfidenceValue') },
            ].map((row) => (
              <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid #f0f0f0' }}>
                <span style={{ fontSize: '13px', fontWeight: '500', color: '#888' }}>{row.label}</span>
                <span style={{ fontSize: '13px', fontWeight: '600', color: '#0F2E1E' }}>{row.value}</span>
              </div>
            ))}
            <div style={{ marginTop: '10px' }}>
              <p style={{ fontSize: '13px', fontWeight: '500', color: '#888', margin: '0 0 4px' }}>{t('featureTreatment')}</p>
              <p style={{ fontSize: '13px', color: '#333', lineHeight: '1.5', margin: 0 }}>{t('featureTreatmentValue')}</p>
            </div>
          </div>
          <button onClick={reset} style={{ marginTop: '10px', padding: '6px 16px', background: '#0F2E1E', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '13px', cursor: 'pointer' }}>
            Reset
          </button>
        </motion.div>
      )}
    </div>
  );
}

function WeatherCard() {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [weatherData, setWeatherData] = useState(false);
  const [geoStatus, setGeoStatus] = useState<'pending' | 'granted' | 'denied'>('pending');
  const [coords, setCoords] = useState<{ lat: number; lon: number } | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude });
          setGeoStatus('granted');
        },
        () => setGeoStatus('denied')
      );
    } else {
      setGeoStatus('denied');
    }
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setWeatherData(true);
    }, 1500);
  };

  return (
    <div id="weather" style={{ background: '#F4F9F6', borderRadius: '20px', padding: '28px', minHeight: '380px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <CloudSun size={20} color="#0F2E1E" />
        <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0F2E1E', margin: 0 }}>{t('featureWeather')}</h3>
      </div>
      <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.5', margin: '0 0 16px' }}>{t('featureWeatherDesc')}</p>

      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('featureWeatherSearchPlaceholder')}
          style={{
            flex: 1,
            padding: '10px 14px',
            borderRadius: '10px',
            border: '1px solid #ddd',
            fontSize: '14px',
            outline: 'none',
            background: '#fff',
          }}
        />
        <button
          type="submit"
          style={{
            padding: '10px 16px',
            background: '#C1F227',
            color: '#0F2E1E',
            border: 'none',
            borderRadius: '10px',
            fontSize: '13px',
            fontWeight: '600',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          {t('featureWeatherCheckButton')}
        </button>
      </form>

      {loading && (
        <div style={{ textAlign: 'center', padding: '24px' }}>
          <div style={{ width: '32px', height: '32px', border: '3px solid #e5e7eb', borderTopColor: '#C1F227', borderRadius: '50%', margin: '0 auto 10px', animation: 'spin 1s linear infinite' }} />
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          <p style={{ fontSize: '13px', color: '#888' }}>{t('featureWeatherFetching')}</p>
        </div>
      )}

      {weatherData && !loading && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ background: '#fff', borderRadius: '12px', padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid #f0f0f0' }}>
            <span style={{ fontSize: '13px', color: '#888' }}>{t('featureWeatherLocation')}</span>
            <span style={{ fontSize: '13px', fontWeight: '600', color: '#0F2E1E' }}>{coords ? `${coords.lat.toFixed(2)}N, ${coords.lon.toFixed(2)}E` : query}</span>
          </div>
          {[
            { label: t('featureWeatherTemp'), value: '29\u00B0C' },
            { label: t('featureWeatherHumidity'), value: '74%' },
            { label: t('featureWeatherWind'), value: '12 km/h' },
            { label: t('featureWeatherPressure'), value: '1011 hPa' },
          ].map((row) => (
            <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid #f0f0f0' }}>
              <span style={{ fontSize: '13px', color: '#888' }}>{row.label}</span>
              <span style={{ fontSize: '13px', fontWeight: '600', color: '#0F2E1E' }}>{row.value}</span>
            </div>
          ))}
          <div style={{ marginTop: '10px', padding: '10px', background: 'rgba(193,242,39,0.1)', borderRadius: '8px' }}>
            <p style={{ fontSize: '13px', color: '#0F2E1E', margin: 0 }}>{t('featureWeatherAdvisory')}</p>
          </div>
          <p style={{ fontSize: '12px', color: geoStatus === 'granted' ? '#22C55E' : '#f59e0b', marginTop: '10px' }}>
            {geoStatus === 'granted' ? t('featureWeatherLiveLocation') : t('featureWeatherFallback')}
          </p>
        </motion.div>
      )}
    </div>
  );
}

function ExpertChatCard() {
  const { t } = useLanguage();
  return (
    <div style={{ background: '#F4F9F6', borderRadius: '20px', padding: '28px', minHeight: '380px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
          <MessageSquare size={20} color="#0F2E1E" />
          <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0F2E1E', margin: 0 }}>{t('featureExpertChat')}</h3>
        </div>
        <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.5', margin: 0 }}>{t('featureExpertChatDesc')}</p>
      </div>
      <a
        href="#expert-chat"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '12px 24px',
          background: '#C1F227',
          color: '#0F2E1E',
          borderRadius: '999px',
          fontSize: '15px',
          fontWeight: '600',
          textDecoration: 'none',
          marginTop: '20px',
          alignSelf: 'flex-start',
        }}
      >
        {t('featureExpertChatCTA')} <ChevronRight size={16} />
      </a>
    </div>
  );
}
