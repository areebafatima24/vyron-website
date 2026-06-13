import { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { LanguageProvider } from './i18n/LanguageContext';
import Navbar, { SignUpModalExternal } from './components/Navbar';
import Hero from './components/Hero';
import VideoCards from './components/VideoCards';
import Mission from './components/Mission';
import Dashboard from './components/Dashboard';
import FeatureCards from './components/FeatureCards';
import ExpertChat from './components/ExpertChat';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function AppContent() {
  const [signUpOpen, setSignUpOpen] = useState(false);
  const [signedUpName, setSignedUpName] = useState('');

  const sectionVariants: Variants = {
    hidden: { opacity: 0, x: -30, scale: 0.98 },
    visible: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.5, ease: 'easeOut' as const } },
  };

  return (
    <div style={{ background: '#F4F9F6', minHeight: '100vh' }}>
      <Navbar signedUpName={signedUpName} onSignUp={() => setSignUpOpen(true)} />
      <SignUpModalExternal
        open={signUpOpen}
        onClose={() => setSignUpOpen(false)}
        onDone={(name) => setSignedUpName(name)}
      />

      <motion.section variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }}>
        <Hero />
      </motion.section>

      <motion.section variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }}>
        <VideoCards />
      </motion.section>

      <motion.section variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }}>
        <Mission />
      </motion.section>

      <motion.section variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }}>
        <Dashboard />
      </motion.section>

      <motion.section variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }}>
        <FeatureCards />
      </motion.section>

      <motion.section variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }}>
        <ExpertChat />
      </motion.section>

      <motion.section variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }}>
        <Services />
      </motion.section>

      <motion.section variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }}>
        <Testimonials />
      </motion.section>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
