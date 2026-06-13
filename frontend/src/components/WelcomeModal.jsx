import { useState, useEffect } from 'react';

export default function WelcomeModal() {
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    // Show only once per session
    const dismissed = sessionStorage.getItem('techversus-welcome-dismissed');
    if (!dismissed) {
      // Small delay so the page renders first, then modal fades in
      const timer = setTimeout(() => setVisible(true), 400);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem('techversus-welcome-dismissed', 'true');
    }, 350);
  };

  if (!visible) return null;

  const steps = [
    {
      icon: '🎯',
      title: 'Pick Two Technologies',
      desc: 'Choose any two technologies, frameworks, or tools you want to compare.',
    },
    {
      icon: '❓',
      title: 'Ask a Question',
      desc: 'Frame a specific question or scenario — the more specific, the better the debate.',
    },
    {
      icon: '⚔️',
      title: 'Watch the AIs Debate',
      desc: 'Three AI models argue for, against, and judge — delivering a final winner.',
    },
  ];

  const aiModels = [
    { name: 'Cohere', role: 'Advocate', color: 'var(--cyan)', dimBg: 'var(--cyan-dim)', icon: '⚡' },
    { name: 'Groq', role: 'Critic', color: 'var(--amber)', dimBg: 'var(--amber-dim)', icon: '🔥' },
    { name: 'Mistral', role: 'Judge', color: 'var(--purple)', dimBg: 'var(--purple-dim)', icon: '⚖️' },
  ];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        background: 'rgba(4, 6, 12, 0.85)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        opacity: closing ? 0 : 1,
        transition: 'opacity 0.35s ease',
        animation: closing ? 'none' : 'modalOverlayIn 0.4s ease forwards',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '580px',
          maxHeight: '90vh',
          overflowY: 'auto',
          background: 'linear-gradient(180deg, rgba(14, 18, 38, 0.97), rgba(10, 14, 28, 0.98))',
          border: '1px solid rgba(148, 163, 184, 0.1)',
          borderRadius: 'var(--radius-xl)',
          boxShadow: '0 24px 80px rgba(0, 0, 0, 0.6), 0 0 120px rgba(0, 229, 255, 0.04), 0 0 120px rgba(180, 122, 255, 0.04)',
          padding: '40px 36px 32px',
          transform: closing ? 'scale(0.95) translateY(10px)' : 'none',
          transition: 'transform 0.35s ease',
          animation: closing ? 'none' : 'modalCardIn 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        }}
      >
        {/* ═══ Header ═══ */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          {/* Animated logo icon */}
          <div
            className="animate-float"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '64px',
              height: '64px',
              borderRadius: '18px',
              background: 'linear-gradient(135deg, rgba(0, 229, 255, 0.12), rgba(180, 122, 255, 0.12))',
              border: '1px solid rgba(148, 163, 184, 0.1)',
              fontSize: '1.8rem',
              marginBottom: '18px',
            }}
          >
            ⚔️
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.6rem',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              background: 'linear-gradient(135deg, var(--cyan), var(--purple-soft))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '8px',
            }}
          >
            Welcome to TechVersus Arena
          </h2>

          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: '0.9rem',
              fontWeight: 300,
              lineHeight: 1.6,
              maxWidth: '420px',
              margin: '0 auto',
            }}
          >
            A Multi-LLM debate engine that pits <strong style={{ color: 'var(--text-primary)', fontWeight: 500 }}>three AI models</strong> against each other to compare any two technologies — giving you balanced, multi-perspective insights.
          </p>
        </div>

        {/* ═══ How It Works ═══ */}
        <div style={{ marginBottom: '24px' }}>
          <div
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '0.68rem',
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              marginBottom: '14px',
              textAlign: 'center',
            }}
          >
            How It Works
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {steps.map((step, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '14px',
                  padding: '14px 16px',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(148, 163, 184, 0.03)',
                  border: '1px solid rgba(148, 163, 184, 0.06)',
                  animation: `modalStepIn 0.4s cubic-bezier(0.4, 0, 0.2, 1) ${0.3 + i * 0.1}s both`,
                }}
              >
                {/* Step number circle */}
                <div
                  style={{
                    flexShrink: 0,
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    background: 'linear-gradient(135deg, rgba(0, 229, 255, 0.1), rgba(180, 122, 255, 0.1))',
                    border: '1px solid rgba(148, 163, 184, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1rem',
                  }}
                >
                  {step.icon}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      marginBottom: '3px',
                    }}
                  >
                    {step.title}
                  </div>
                  <div
                    style={{
                      fontSize: '0.78rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.5,
                      fontWeight: 300,
                    }}
                  >
                    {step.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ═══ AI Models ═══ */}
        <div style={{ marginBottom: '28px' }}>
          <div
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '0.68rem',
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              marginBottom: '14px',
              textAlign: 'center',
            }}
          >
            Powered By
          </div>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {aiModels.map((ai, i) => (
              <div
                key={i}
                style={{
                  flex: '1 1 0',
                  minWidth: '140px',
                  textAlign: 'center',
                  padding: '14px 12px',
                  borderRadius: 'var(--radius-md)',
                  background: ai.dimBg,
                  border: `1px solid ${ai.color}22`,
                  animation: `modalStepIn 0.4s cubic-bezier(0.4, 0, 0.2, 1) ${0.6 + i * 0.08}s both`,
                }}
              >
                <div style={{ fontSize: '1.1rem', marginBottom: '6px' }}>{ai.icon}</div>
                <div
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: ai.color,
                    letterSpacing: '0.04em',
                  }}
                >
                  {ai.name}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6rem',
                    color: 'var(--text-muted)',
                    marginTop: '2px',
                    letterSpacing: '0.06em',
                  }}
                >
                  {ai.role}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ═══ CTA Button ═══ */}
        <button
          id="welcome-close-btn"
          onClick={handleClose}
          className="cyber-btn"
          style={{
            width: '100%',
            padding: '16px',
            fontSize: '0.88rem',
            background: 'linear-gradient(135deg, #00b8d4, #00e5ff, #00b8d4)',
            backgroundSize: '200% 200%',
            color: 'var(--text-inverse)',
            boxShadow: '0 4px 24px rgba(0, 229, 255, 0.2)',
            animation: 'gradientShift 3s ease-in-out infinite',
          }}
        >
          🚀 Let's Get Started
        </button>

        {/* Dismiss hint */}
        <p
          style={{
            textAlign: 'center',
            marginTop: '12px',
            fontSize: '0.68rem',
            color: 'var(--text-muted)',
            fontWeight: 300,
          }}
        >
          Click anywhere outside or press the button to continue
        </p>
      </div>

      {/* ═══ Keyframe styles injected inline ═══ */}
      <style>{`
        @keyframes modalOverlayIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes modalCardIn {
          from {
            opacity: 0;
            transform: scale(0.92) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        @keyframes modalStepIn {
          from {
            opacity: 0;
            transform: translateX(-12px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}
