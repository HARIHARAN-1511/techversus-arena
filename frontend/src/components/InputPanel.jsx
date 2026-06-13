export default function InputPanel({
  tech1, tech2, question,
  setTech1, setTech2, setQuestion,
  onStartDebate, onTryExample,
  isLoading,
}) {
  const canStart = tech1.trim() && tech2.trim() && question.trim() && !isLoading;

  return (
    <section className="container-narrow mt-2">
      <div className="glass-card" style={{ padding: '28px 32px' }}>

        {/* Tech inputs row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Tech 1 */}
          <div>
            <label
              htmlFor="tech1-input"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '10px',
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: 'var(--cyan)',
                  boxShadow: '0 0 8px var(--cyan-glow)',
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--cyan)',
                }}
              >
                Technology 1
              </span>
            </label>
            <input
              id="tech1-input"
              type="text"
              className="cyber-input"
              placeholder="e.g. React"
              value={tech1}
              onChange={(e) => setTech1(e.target.value)}
              disabled={isLoading}
            />
          </div>

          {/* Tech 2 */}
          <div>
            <label
              htmlFor="tech2-input"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '10px',
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: 'var(--amber)',
                  boxShadow: '0 0 8px var(--amber-glow)',
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--amber)',
                }}
              >
                Technology 2
              </span>
            </label>
            <input
              id="tech2-input"
              type="text"
              className="cyber-input"
              placeholder="e.g. Vue"
              value={tech2}
              onChange={(e) => setTech2(e.target.value)}
              disabled={isLoading}
            />
          </div>
        </div>

        {/* VS Separator */}
        <div className="flex items-center gap-4 my-5">
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, transparent, var(--border-medium), transparent)' }} />
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '0.7rem',
              fontWeight: 700,
              letterSpacing: '0.2em',
              color: 'var(--text-muted)',
              padding: '5px 16px',
              borderRadius: '100px',
              background: 'rgba(148, 163, 184, 0.05)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            ⚔️ VS ⚔️
          </span>
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, transparent, var(--border-medium), transparent)' }} />
        </div>

        {/* Question */}
        <div style={{ marginBottom: '24px' }}>
          <label
            htmlFor="question-input"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '10px',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'var(--purple)',
                boxShadow: '0 0 8px var(--purple-glow)',
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.72rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--purple)',
              }}
            >
              Debate Question
            </span>
          </label>
          <textarea
            id="question-input"
            className="cyber-input"
            style={{ minHeight: '100px', resize: 'vertical' }}
            placeholder="e.g. Which is better for building a real-time dashboard?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            disabled={isLoading}
          />
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            id="start-debate-btn"
            className="cyber-btn flex-1"
            style={{
              padding: '16px 32px',
              fontSize: '0.95rem',
              background: canStart
                ? 'linear-gradient(135deg, #00b8d4, #00e5ff, #00b8d4)'
                : 'rgba(100, 116, 139, 0.15)',
              backgroundSize: '200% 200%',
              color: canStart ? 'var(--text-inverse)' : 'var(--text-muted)',
              boxShadow: canStart
                ? '0 4px 24px rgba(0, 229, 255, 0.25), 0 0 60px rgba(0, 229, 255, 0.08)'
                : 'none',
              animation: canStart ? 'gradientShift 3s ease-in-out infinite' : 'none',
            }}
            onClick={onStartDebate}
            disabled={!canStart}
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <span
                  className="animate-spin"
                  style={{
                    display: 'inline-block',
                    width: '16px',
                    height: '16px',
                    border: '2px solid rgba(6, 8, 15, 0.3)',
                    borderTopColor: 'var(--text-inverse)',
                    borderRadius: '50%',
                  }}
                />
                Debating...
              </span>
            ) : (
              '⚔️  Start Debate'
            )}
          </button>

          <button
            id="try-example-btn"
            className="cyber-btn"
            style={{
              padding: '16px 24px',
              fontSize: '0.82rem',
              background: 'transparent',
              color: 'var(--purple)',
              border: '1px solid rgba(180, 122, 255, 0.25)',
            }}
            onClick={onTryExample}
            disabled={isLoading}
          >
            Try Example
          </button>
        </div>
      </div>
    </section>
  );
}
