export default function BatiLienLogo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = { sm: { text: 18, icon: 20 }, md: { text: 22, icon: 26 }, lg: { text: 28, icon: 32 } };
  const s = sizes[size];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <span style={{ fontSize: s.icon }}>🏗️</span>
      <span style={{ fontSize: s.text, fontWeight: 800, color: 'var(--primary)', letterSpacing: '-0.5px' }}>
        Bâti<span style={{ color: 'var(--accent)' }}>Lien</span>
      </span>
    </div>
  );
}
