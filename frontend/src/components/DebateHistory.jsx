import { useState } from 'react';

export default function DebateHistory({ history }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!history || history.length === 0) return null;

  return (
    <div className="glass-card" style={{ overflow: 'hidden' }}>
      {/* Toggle header */}
      <button
        id="history-toggle-btn"
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '18px 24px',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          fontFamily: 'var(--font-heading)',
          transition: 'background 0.2s ease',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '1rem' }}>📜</span>
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--text-secondary)',
            }}
          >
            Recent Debates
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              padding: '2px 10px',
              borderRadius: '100px',
              background: 'var(--purple-dim)',
              color: 'var(--purple)',
              border: '1px solid rgba(180, 122, 255, 0.2)',
              fontWeight: 500,
            }}
          >
            {history.length}
          </span>
        </span>
        <span
          style={{
            fontSize: '0.7rem',
            color: 'var(--text-muted)',
            transition: 'transform 0.3s ease',
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
          }}
        >
          ▼
        </span>
      </button>

      {/* Collapsible list */}
      <div
        style={{
          maxHeight: isOpen ? `${history.length * 90 + 40}px` : '0',
          opacity: isOpen ? 1 : 0,
          overflow: 'hidden',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <div style={{ padding: '0 24px 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {history.map((item, idx) => (
            <div
              key={item.id || idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '14px 18px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(12, 16, 36, 0.5)',
                border: '1px solid var(--border-subtle)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(18, 24, 52, 0.6)';
                e.currentTarget.style.borderColor = 'var(--border-medium)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(12, 16, 36, 0.5)';
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
              }}
            >
              {/* Tech matchup */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                <span
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    padding: '3px 10px',
                    borderRadius: '6px',
                    background: 'var(--cyan-dim)',
                    color: 'var(--cyan)',
                    fontFamily: 'var(--font-heading)',
                    letterSpacing: '0.04em',
                  }}
                >
                  {item.tech1}
                </span>
                <span
                  style={{
                    fontSize: '0.6rem',
                    color: 'var(--text-muted)',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                  }}
                >
                  VS
                </span>
                <span
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    padding: '3px 10px',
                    borderRadius: '6px',
                    background: 'var(--amber-dim)',
                    color: 'var(--amber)',
                    fontFamily: 'var(--font-heading)',
                    letterSpacing: '0.04em',
                  }}
                >
                  {item.tech2}
                </span>
              </div>

              {/* Question */}
              <p
                style={{
                  flex: 1,
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  minWidth: 0,
                }}
                title={item.question}
              >
                {item.question}
              </p>

              {/* Winner */}
              <span
                style={{
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  padding: '4px 14px',
                  borderRadius: '100px',
                  background: 'var(--purple-dim)',
                  color: 'var(--purple)',
                  border: '1px solid rgba(180, 122, 255, 0.2)',
                  fontFamily: 'var(--font-heading)',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  flexShrink: 0,
                  whiteSpace: 'nowrap',
                }}
              >
                🏆 {item.winner}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
