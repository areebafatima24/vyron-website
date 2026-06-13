import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';

export default function Dashboard() {
  const { t } = useLanguage();
  const [completedDays, setCompletedDays] = useState<Set<number>>(new Set());

  const healthScore = 89;
  const waterEfficiency = 84;

  const timeline = [
    { day: 1, text: t('dashDay1') },
    { day: 2, text: t('dashDay2') },
    { day: 3, text: t('dashDay3') },
    { day: 4, text: t('dashDay4') },
    { day: 5, text: t('dashDay5') },
    { day: 6, text: t('dashDay6') },
    { day: 7, text: t('dashDay7') },
  ];

  const toggleDay = (day: number) => {
    setCompletedDays((prev) => {
      const next = new Set(prev);
      if (next.has(day)) next.delete(day);
      else next.add(day);
      return next;
    });
  };

  // Mini line chart SVG for yield
  const yieldPoints = [40, 55, 45, 60, 50, 70, 65, 80, 75, 90];
  const yieldPath = yieldPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${i * 20} ${100 - p}`).join(' ');

  return (
    <section style={{ background: '#F4F9F6', padding: '80px 32px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '28px', fontWeight: '700', color: '#0F2E1E', marginBottom: '32px' }}>{t('dashTitle')}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }} className="!grid-cols-1 md:!grid-cols-2">
          {/* Left Panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Farm Health Score */}
            <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              <p style={{ fontSize: '13px', fontWeight: '500', color: '#888', margin: '0 0 16px' }}>{t('dashHealthScore')}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div className="animate-pulse-ring" style={{ position: 'relative', width: '80px', height: '80px' }}>
                  <svg width="80" height="80" viewBox="0 0 80 80">
                    <circle cx="40" cy="40" r="34" fill="none" stroke="#e5e7eb" strokeWidth="6" />
                    <circle
                      cx="40" cy="40" r="34" fill="none" stroke="#22C55E" strokeWidth="6"
                      strokeDasharray={`${(healthScore / 100) * 213.6} 213.6`}
                      strokeLinecap="round"
                      transform="rotate(-90 40 40)"
                    />
                  </svg>
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', fontWeight: '700', color: '#0F2E1E' }}>
                    {healthScore}
                  </div>
                </div>
                <span style={{ fontSize: '24px', fontWeight: '700', color: '#0F2E1E' }}>{healthScore}/100</span>
              </div>
            </div>

            {/* Disease Risk */}
            <div style={{ background: '#fff', borderRadius: '16px', padding: '20px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '14px', fontWeight: '500', color: '#555' }}>{t('dashDiseaseRisk')}</span>
              <span style={{ padding: '4px 12px', background: 'rgba(34,197,94,0.1)', color: '#22C55E', borderRadius: '999px', fontSize: '13px', fontWeight: '600' }}>{t('dashDiseaseRiskValue')}</span>
            </div>

            {/* Yield Prediction */}
            <div style={{ background: '#fff', borderRadius: '16px', padding: '20px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              <p style={{ fontSize: '13px', fontWeight: '500', color: '#888', margin: '0 0 4px' }}>{t('dashYieldPrediction')}</p>
              <p style={{ fontSize: '18px', fontWeight: '700', color: '#0F2E1E', margin: '0 0 12px' }}>{t('dashYieldPredictionValue')}</p>
              <svg width="180" height="50" viewBox="0 0 180 100" style={{ overflow: 'visible' }}>
                <path d={yieldPath} fill="none" stroke="#C1F227" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            {/* Water Efficiency */}
            <div style={{ background: '#fff', borderRadius: '16px', padding: '20px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '14px', fontWeight: '500', color: '#555' }}>{t('dashWaterEfficiency')}</span>
                <span style={{ fontSize: '14px', fontWeight: '700', color: '#0F2E1E' }}>{waterEfficiency}%</span>
              </div>
              <div style={{ width: '100%', height: '10px', background: '#e5e7eb', borderRadius: '999px', overflow: 'hidden' }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${waterEfficiency}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  style={{ height: '100%', background: 'linear-gradient(90deg, #22C55E, #C1F227)', borderRadius: '999px' }}
                />
              </div>
            </div>
          </div>

          {/* Right Panel — Timeline */}
          <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#0F2E1E', margin: '0 0 20px' }}>{t('dashTimeline')}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {timeline.map((item) => {
                const done = completedDays.has(item.day);
                return (
                  <button
                    key={item.day}
                    onClick={() => toggleDay(item.day)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 16px',
                      background: done ? 'rgba(34,197,94,0.08)' : '#f9fafb',
                      border: `1px solid ${done ? 'rgba(34,197,94,0.2)' : '#e5e7eb'}`,
                      borderRadius: '12px',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.2s',
                    }}
                  >
                    <span
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        background: done ? '#22C55E' : '#e5e7eb',
                        color: done ? '#fff' : '#888',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        fontWeight: '600',
                        flexShrink: 0,
                      }}
                    >
                      {done ? '\u2713' : item.day}
                    </span>
                    <span style={{ fontSize: '14px', fontWeight: '500', color: done ? '#22C55E' : '#333', textDecoration: done ? 'line-through' : 'none' }}>
                      {done ? t('dashCompleted') : item.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
