import ScoreBar from './ScoreBar';
import WinnerBadge from './WinnerBadge';

const accentConfig = {
  cyan: {
    borderClass: 'border-accent-cyan',
    color: '#00e5ff',
    roleBg: 'rgba(0, 229, 255, 0.08)',
    roleBorder: 'rgba(0, 229, 255, 0.2)',
    badgeBg: 'var(--cyan-dim)',
    badgeColor: 'var(--cyan)',
    badgeBorder: 'rgba(0, 229, 255, 0.2)',
    headerGradient: 'linear-gradient(135deg, rgba(0, 229, 255, 0.06), transparent)',
  },
  amber: {
    borderClass: 'border-accent-amber',
    color: '#ffb300',
    roleBg: 'rgba(255, 179, 0, 0.08)',
    roleBorder: 'rgba(255, 179, 0, 0.2)',
    badgeBg: 'var(--amber-dim)',
    badgeColor: 'var(--amber)',
    badgeBorder: 'rgba(255, 179, 0, 0.2)',
    headerGradient: 'linear-gradient(135deg, rgba(255, 179, 0, 0.06), transparent)',
  },
  purple: {
    borderClass: 'border-accent-purple',
    color: '#b47aff',
    roleBg: 'rgba(180, 122, 255, 0.08)',
    roleBorder: 'rgba(180, 122, 255, 0.2)',
    badgeBg: 'var(--purple-dim)',
    badgeColor: 'var(--purple)',
    badgeBorder: 'rgba(180, 122, 255, 0.2)',
    headerGradient: 'linear-gradient(135deg, rgba(180, 122, 255, 0.06), transparent)',
  },
};

function TypingDots({ color }) {
  return (
    <div className="flex items-center justify-center gap-2 py-16">
      <span className="typing-dot" style={{ background: color }} />
      <span className="typing-dot" style={{ background: color }} />
      <span className="typing-dot" style={{ background: color }} />
    </div>
  );
}

function TechBadge({ techName, config }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        fontSize: '0.7rem',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        padding: '5px 14px',
        borderRadius: '100px',
        background: config.badgeBg,
        color: config.badgeColor,
        border: `1px solid ${config.badgeBorder}`,
        fontFamily: 'var(--font-heading)',
      }}
    >
      {techName}
    </span>
  );
}

export default function DebateColumn({
  role,
  title,
  aiName,
  emoji,
  accentColor,
  techName,
  loading,
  result,
  scoreLabel,
}) {
  const config = accentConfig[accentColor] || accentConfig.cyan;
  const hasError = result?.error;
  const hasText = result?.text;

  return (
    <div
      className={`glass-card ${config.borderClass} flex flex-col h-full`}
      style={{ overflow: 'hidden' }}
    >
      {/* ═══ Card Header ═══ */}
      <div
        style={{
          padding: '20px 24px 16px',
          background: config.headerGradient,
          borderBottom: `1px solid ${config.roleBorder}`,
        }}
      >
        {/* Role badge + AI name row */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <span
              style={{
                fontSize: '1.4rem',
                filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.15))',
              }}
            >
              {emoji}
            </span>
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  color: config.color,
                  letterSpacing: '0.04em',
                  lineHeight: 1.2,
                }}
              >
                {title}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.65rem',
                  color: 'var(--text-muted)',
                  letterSpacing: '0.06em',
                  marginTop: '2px',
                }}
              >
                via {aiName}
              </div>
            </div>
          </div>

          {/* Status indicator */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: loading ? 'var(--amber)' : hasText ? 'var(--green)' : hasError ? 'var(--red)' : 'var(--text-muted)',
                boxShadow: loading
                  ? '0 0 8px var(--amber-glow)'
                  : hasText
                    ? '0 0 8px rgba(74, 222, 128, 0.4)'
                    : 'none',
                animation: loading ? 'neonPulse 1.5s ease-in-out infinite' : 'none',
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6rem',
                color: loading ? 'var(--amber)' : hasText ? 'var(--green)' : hasError ? 'var(--red)' : 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              {loading ? 'Thinking' : hasText ? 'Done' : hasError ? 'Error' : 'Idle'}
            </span>
          </div>
        </div>

        {/* Tech Badge */}
        <TechBadge techName={techName} config={config} />
      </div>

      {/* ═══ Card Body ═══ */}
      <div
        className="flex-1"
        style={{
          padding: '20px 24px',
          overflowY: 'auto',
          maxHeight: '500px',
        }}
      >
        {loading && <TypingDots color={config.color} />}

        {!loading && hasError && (
          <div
            style={{
              textAlign: 'center',
              padding: '32px 20px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(248, 113, 113, 0.06)',
              border: '1px solid rgba(248, 113, 113, 0.15)',
            }}
          >
            <span style={{ fontSize: '1.5rem', display: 'block', marginBottom: '8px' }}>⚠️</span>
            <p style={{ fontSize: '0.82rem', color: 'var(--red)', fontWeight: 500 }}>
              {result.error}
            </p>
          </div>
        )}

        {!loading && hasText && (
          <div className="response-text">{result.text}</div>
        )}

        {!loading && !hasError && !hasText && (
          <div
            className="animate-shimmer"
            style={{
              textAlign: 'center',
              padding: '40px 20px',
              borderRadius: 'var(--radius-md)',
              color: 'var(--text-muted)',
            }}
          >
            <p style={{ fontSize: '0.82rem', fontWeight: 400 }}>Awaiting debate...</p>
          </div>
        )}
      </div>

      {/* ═══ Card Footer — Score / Winner ═══ */}
      <div style={{ padding: '0 24px 20px' }}>
        {!loading && hasText && role !== 'judge' && (
          <ScoreBar
            label={scoreLabel}
            score={result.score}
            accentColor={accentColor}
          />
        )}

        {!loading && hasText && role === 'judge' && (
          <WinnerBadge winner={result.winner} />
        )}
      </div>
    </div>
  );
}
