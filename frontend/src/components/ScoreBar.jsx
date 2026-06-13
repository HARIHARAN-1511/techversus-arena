export default function ScoreBar({ label, score, accentColor }) {
  const colorMap = {
    cyan: {
      bar: '#00e5ff',
      barEnd: '#00b8d4',
      bg: 'rgba(0, 229, 255, 0.06)',
      glow: 'rgba(0, 229, 255, 0.3)',
      text: '#00e5ff',
    },
    amber: {
      bar: '#ffb300',
      barEnd: '#ff8f00',
      bg: 'rgba(255, 179, 0, 0.06)',
      glow: 'rgba(255, 179, 0, 0.3)',
      text: '#ffb300',
    },
    purple: {
      bar: '#b47aff',
      barEnd: '#9333ea',
      bg: 'rgba(180, 122, 255, 0.06)',
      glow: 'rgba(180, 122, 255, 0.3)',
      text: '#b47aff',
    },
  };

  const colors = colorMap[accentColor] || colorMap.cyan;
  const clampedScore = Math.min(100, Math.max(0, score || 0));

  // Determine score quality
  const getLabel = () => {
    if (clampedScore >= 85) return 'Excellent';
    if (clampedScore >= 70) return 'Strong';
    if (clampedScore >= 50) return 'Moderate';
    if (clampedScore >= 30) return 'Weak';
    return 'Low';
  };

  return (
    <div
      style={{
        padding: '16px 18px',
        borderRadius: 'var(--radius-md)',
        background: colors.bg,
        border: `1px solid ${colors.bg}`,
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between" style={{ marginBottom: '10px' }}>
        <div className="flex items-center gap-2">
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '0.68rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: colors.text,
            }}
          >
            {label}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.6rem',
              color: 'var(--text-muted)',
              padding: '2px 8px',
              borderRadius: '100px',
              background: 'rgba(148, 163, 184, 0.06)',
            }}
          >
            {getLabel()}
          </span>
        </div>

        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '1rem',
            fontWeight: 700,
            color: colors.text,
            letterSpacing: '-0.02em',
          }}
        >
          {clampedScore}
          <span style={{ fontSize: '0.65rem', fontWeight: 400, color: 'var(--text-muted)' }}>/100</span>
        </span>
      </div>

      {/* Bar */}
      <div
        className="score-gauge-track"
        style={{ height: '6px' }}
      >
        <div
          className="score-gauge-fill animate-score-fill"
          style={{
            width: `${clampedScore}%`,
            background: `linear-gradient(90deg, ${colors.barEnd}, ${colors.bar})`,
            boxShadow: `0 0 12px ${colors.glow}`,
            color: colors.bar,
          }}
        />
      </div>
    </div>
  );
}
