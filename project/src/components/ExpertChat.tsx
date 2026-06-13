import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface Message {
  id: number;
  role: 'user' | 'expert';
  text: string;
  time: string;
}

export default function ExpertChat() {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const feedRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  const questionKeys = ['chatQuestion1', 'chatQuestion2', 'chatQuestion3'];
  const answerKeys = ['chatAnswer1', 'chatAnswer2', 'chatAnswer3'];

  useEffect(() => {
    if (feedRef.current) feedRef.current.scrollTop = feedRef.current.scrollHeight;
  }, [messages, typing]);

  const getTimestamp = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const addResponse = (questionIdx: number) => {
    const qText = t(questionKeys[questionIdx]);
    const aText = t(answerKeys[questionIdx]);

    const userMsg: Message = { id: nextId.current++, role: 'user', text: qText, time: getTimestamp() };
    setMessages((prev) => [...prev, userMsg]);
    setTyping(true);

    setTimeout(() => {
      const expertMsg: Message = { id: nextId.current++, role: 'expert', text: aText, time: getTimestamp() };
      setMessages((prev) => [...prev, expertMsg]);
      setTyping(false);
    }, 1000);
  };

  const handlePillClick = (idx: number) => addResponse(idx);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg: Message = { id: nextId.current++, role: 'user', text: input, time: getTimestamp() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    // Generic response
    setTimeout(() => {
      const expertMsg: Message = {
        id: nextId.current++,
        role: 'expert',
        text: t('chatAnswer1'),
        time: getTimestamp(),
      };
      setMessages((prev) => [...prev, expertMsg]);
      setTyping(false);
    }, 1000);
  };

  return (
    <section id="expert-chat" style={{ background: '#F4F9F6', padding: '80px 32px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#0F2E1E', marginBottom: '24px' }}>{t('chatTitle')}</h2>

        {/* Chat Feed */}
        <div
          ref={feedRef}
          style={{
            background: '#fff',
            borderRadius: '16px',
            padding: '20px',
            height: '360px',
            overflowY: 'auto',
            marginBottom: '16px',
            boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
          }}
        >
          {messages.length === 0 && !typing && (
            <div style={{ textAlign: 'center', padding: '60px 0', color: '#aaa' }}>
              <p style={{ fontSize: '14px', margin: 0 }}>Select a question below or type your own</p>
            </div>
          )}
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  display: 'flex',
                  justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  marginBottom: '12px',
                }}
              >
                <div
                  style={{
                    maxWidth: '80%',
                    padding: '12px 16px',
                    background: msg.role === 'user' ? '#0F2E1E' : '#f1f5f9',
                    color: msg.role === 'user' ? '#fff' : '#333',
                    borderRadius: msg.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                    fontSize: '14px',
                    lineHeight: '1.5',
                  }}
                >
                  <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{msg.text}</p>
                  <p style={{ margin: '4px 0 0', fontSize: '11px', opacity: 0.5 }}>{msg.time}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {typing && (
            <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '12px' }}>
              <div style={{ padding: '12px 16px', background: '#f1f5f9', borderRadius: '16px 16px 16px 4px' }}>
                <div style={{ display: 'flex', gap: '4px' }}>
                  <span style={{ width: '6px', height: '6px', background: '#aaa', borderRadius: '50%', animation: 'pulse 1s infinite' }} />
                  <span style={{ width: '6px', height: '6px', background: '#aaa', borderRadius: '50%', animation: 'pulse 1s infinite 0.2s' }} />
                  <span style={{ width: '6px', height: '6px', background: '#aaa', borderRadius: '50%', animation: 'pulse 1s infinite 0.4s' }} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Suggested pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
          {questionKeys.map((key, i) => (
            <button
              key={key}
              onClick={() => handlePillClick(i)}
              style={{
                padding: '8px 16px',
                background: '#fff',
                border: '1px solid #ddd',
                borderRadius: '999px',
                fontSize: '13px',
                color: '#333',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#C1F227'; e.currentTarget.style.color = '#0F2E1E'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#ddd'; e.currentTarget.style.color = '#333'; }}
            >
              {t(key)}
            </button>
          ))}
        </div>

        {/* Input */}
        <form onSubmit={handleSend} style={{ display: 'flex', gap: '8px' }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t('chatPlaceholder')}
            style={{
              flex: 1,
              padding: '12px 16px',
              borderRadius: '12px',
              border: '1px solid #ddd',
              fontSize: '14px',
              outline: 'none',
              background: '#fff',
            }}
          />
          <button
            type="submit"
            style={{
              padding: '12px 20px',
              background: '#C1F227',
              color: '#0F2E1E',
              border: 'none',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Send size={16} /> {t('chatSend')}
          </button>
        </form>
      </div>
    </section>
  );
}
