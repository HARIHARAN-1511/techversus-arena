export default function WinnerBadge({ winner }) {
  if (!winner || winner === 'Undecided') return null;

  return (
    <div className="flex justify-center">
      <div
        className="animate-neon-pulse"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          padding: '14px 28px',
          borderRadius: 'var(--radius-md)',
          background: 'linear-gradient(135deg, rgba(180, 122, 255, 0.12), rgba(180, 122, 255, 0.04))',
          border: '1px solid rgba(180, 122, 255, 0.35)',
          color: '#b47aff',
          fontFamily: 'var(--font-heading)',
          fontWeight: 700,
          fontSize: '0.85rem',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
        }}
      >
        <span style={{ fontSize: '1.15rem' }}>🏆</span>
        <span>Winner: {winner}</span>
      </div>
    </div>
  );
}
