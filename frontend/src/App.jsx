import { useState, useEffect, useCallback } from 'react';
import InputPanel from './components/InputPanel';
import DebateColumn from './components/DebateColumn';
import DebateHistory from './components/DebateHistory';
import WelcomeModal from './components/WelcomeModal';
import './index.css';

const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000') + '/api/debate';

function App() {
  const [tech1, setTech1] = useState('');
  const [tech2, setTech2] = useState('');
  const [question, setQuestion] = useState('');

  // Per-AI loading states
  const [geminiLoading, setGeminiLoading] = useState(false);
  const [groqLoading, setGroqLoading] = useState(false);
  const [mistralLoading, setMistralLoading] = useState(false);

  // Per-AI results
  const [geminiResult, setGeminiResult] = useState(null);
  const [groqResult, setGroqResult] = useState(null);
  const [mistralResult, setMistralResult] = useState(null);

  // Debate started flag (to show results section)
  const [debateStarted, setDebateStarted] = useState(false);

  // History
  const [history, setHistory] = useState(() => {
    try {
      const stored = localStorage.getItem('techversus-history');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Persist history to localStorage
  useEffect(() => {
    localStorage.setItem('techversus-history', JSON.stringify(history));
  }, [history]);

  // Track when all 3 have resolved to add to history
  const [pendingHistory, setPendingHistory] = useState(null);

  useEffect(() => {
    if (
      pendingHistory &&
      !geminiLoading && !groqLoading && !mistralLoading &&
      debateStarted
    ) {
      const entry = {
        id: Date.now(),
        tech1: pendingHistory.tech1,
        tech2: pendingHistory.tech2,
        question: pendingHistory.question,
        winner: mistralResult?.winner || 'Undecided',
        timestamp: new Date().toLocaleString(),
      };
      setHistory((prev) => [entry, ...prev].slice(0, 5));
      setPendingHistory(null);
    }
  }, [geminiLoading, groqLoading, mistralLoading, debateStarted, pendingHistory, mistralResult]);

  const isLoading = geminiLoading || groqLoading || mistralLoading;

  const handleStartDebate = useCallback(() => {
    if (!tech1.trim() || !tech2.trim() || !question.trim()) return;

    // Reset states
    setGeminiResult(null);
    setGroqResult(null);
    setMistralResult(null);
    setDebateStarted(true);
    setGeminiLoading(true);
    setGroqLoading(true);
    setMistralLoading(true);

    const body = JSON.stringify({
      tech1: tech1.trim(),
      tech2: tech2.trim(),
      question: question.trim(),
    });

    const headers = { 'Content-Type': 'application/json' };

    // Store for history
    setPendingHistory({ tech1: tech1.trim(), tech2: tech2.trim(), question: question.trim() });

    // Fire 3 independent fetch calls — each column updates as soon as its API responds
    fetch(`${API_BASE}/gemini`, { method: 'POST', headers, body })
      .then((res) => res.json())
      .then((data) => setGeminiResult(data))
      .catch(() => setGeminiResult({ text: null, error: 'Cohere API unavailable' }))
      .finally(() => setGeminiLoading(false));

    fetch(`${API_BASE}/groq`, { method: 'POST', headers, body })
      .then((res) => res.json())
      .then((data) => setGroqResult(data))
      .catch(() => setGroqResult({ text: null, error: 'Groq API unavailable' }))
      .finally(() => setGroqLoading(false));

    fetch(`${API_BASE}/mistral`, { method: 'POST', headers, body })
      .then((res) => res.json())
      .then((data) => setMistralResult(data))
      .catch(() => setMistralResult({ text: null, error: 'Mistral API unavailable' }))
      .finally(() => setMistralLoading(false));
  }, [tech1, tech2, question]);

  const handleTryExample = () => {
    setTech1('React');
    setTech2('Vue');
    setQuestion('Which is better for building a real-time dashboard with live data updates?');
  };

  // Determine completed count for progress
  const completedCount = [geminiResult, groqResult, mistralResult].filter(Boolean).length;

  return (
    <div className="min-h-screen pb-16">
      {/* ═══ WELCOME MODAL ═══ */}
      <WelcomeModal />

      {/* ═══ HEADER ═══ */}
      <header className="text-center pt-12 pb-8 px-4">
        {/* Top badge */}
        <div className="flex justify-center mb-5">
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '0.7rem',
              fontWeight: 600,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              padding: '6px 18px',
              borderRadius: '100px',
              background: 'rgba(148, 163, 184, 0.06)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            Multi-LLM Debate Engine
          </span>
        </div>

        {/* Main title */}
        <h1
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.2rem, 5vw, 3.6rem)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
            background: 'linear-gradient(135deg, var(--cyan), var(--purple-soft), var(--amber-soft))',
            backgroundSize: '200% 200%',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            animation: 'gradientShift 6s ease-in-out infinite',
            marginBottom: '12px',
          }}
        >
          TechVersus Arena
        </h1>

        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: '1.05rem',
            fontWeight: 300,
            letterSpacing: '0.02em',
            maxWidth: '440px',
            margin: '0 auto',
          }}
        >
          One question · Three AI perspectives · One winner
        </p>

        {/* Decorative line */}
        <div
          style={{
            marginTop: '20px',
            marginLeft: 'auto',
            marginRight: 'auto',
            width: '100px',
            height: '2px',
            borderRadius: '2px',
            background: 'linear-gradient(90deg, transparent, var(--cyan), var(--purple), var(--amber), transparent)',
            opacity: 0.6,
          }}
        />
      </header>

      {/* ═══ INPUT SECTION ═══ */}
      <InputPanel
        tech1={tech1}
        tech2={tech2}
        question={question}
        setTech1={setTech1}
        setTech2={setTech2}
        setQuestion={setQuestion}
        onStartDebate={handleStartDebate}
        onTryExample={handleTryExample}
        isLoading={isLoading}
      />

      {/* ═══ PROGRESS INDICATOR ═══ */}
      {debateStarted && isLoading && (
        <div className="container-narrow mt-8">
          <div
            className="flex items-center justify-center gap-3"
            style={{
              padding: '14px 24px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(0, 229, 255, 0.04)',
              border: '1px solid rgba(0, 229, 255, 0.1)',
            }}
          >
            <span
              className="animate-spin"
              style={{
                display: 'inline-block',
                width: '16px',
                height: '16px',
                border: '2px solid rgba(0, 229, 255, 0.3)',
                borderTopColor: 'var(--cyan)',
                borderRadius: '50%',
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.8rem',
                fontWeight: 600,
                letterSpacing: '0.06em',
                color: 'var(--cyan)',
                textTransform: 'uppercase',
              }}
            >
              AIs Debating — {completedCount}/3 responded
            </span>
          </div>
        </div>
      )}

      {/* ═══ RESULTS SECTION ═══ */}
      {debateStarted && (
        <section className="container-wide mt-10">
          {/* Matchup display */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                fontSize: '1rem',
                color: 'var(--cyan)',
                letterSpacing: '0.04em',
              }}
            >
              {tech1 || '—'}
            </span>
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: '0.15em',
                color: 'var(--text-muted)',
                padding: '4px 14px',
                borderRadius: '100px',
                background: 'rgba(148, 163, 184, 0.06)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              VS
            </span>
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                fontSize: '1rem',
                color: 'var(--amber)',
                letterSpacing: '0.04em',
              }}
            >
              {tech2 || '—'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Column 1 — Cohere PRO */}
            <div className="animate-fade-in">
              <DebateColumn
                role="pro"
                title="Advocate"
                aiName="Cohere"
                emoji="⚡"
                accentColor="cyan"
                techName={tech1}
                loading={geminiLoading}
                result={geminiResult}
                scoreLabel="Strength"
              />
            </div>

            {/* Column 2 — Groq CON */}
            <div className="animate-fade-in-delay-1">
              <DebateColumn
                role="con"
                title="Critic"
                aiName="Groq"
                emoji="🔥"
                accentColor="amber"
                techName={tech2}
                loading={groqLoading}
                result={groqResult}
                scoreLabel="Risk"
              />
            </div>

            {/* Column 3 — Mistral JUDGE */}
            <div className="animate-fade-in-delay-2">
              <DebateColumn
                role="judge"
                title="Judge"
                aiName="Mistral"
                emoji="⚖️"
                accentColor="purple"
                techName="Neutral"
                loading={mistralLoading}
                result={mistralResult}
                scoreLabel=""
              />
            </div>
          </div>
        </section>
      )}

      {/* ═══ HISTORY SECTION ═══ */}
      {history.length > 0 && (
        <section className="container-narrow mt-14">
          <DebateHistory history={history} />
        </section>
      )}

      {/* ═══ FOOTER ═══ */}
      <footer className="text-center mt-20 pb-8 px-4">
        <div
          style={{
            width: '60px',
            height: '1px',
            background: 'var(--border-medium)',
            margin: '0 auto 16px',
          }}
        />
        <p
          style={{
            color: 'var(--text-muted)',
            fontSize: '0.75rem',
            letterSpacing: '0.04em',
          }}
        >
          Powered by Cohere · Groq · Mistral
        </p>
        <p
          style={{
            color: 'var(--text-muted)',
            fontSize: '0.7rem',
            opacity: 0.6,
            marginTop: '4px',
          }}
        >
          TechVersus Arena © {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}

export default App;
