// Inline styles: dynamic values come straight from props.
export default function StatCard({ label, value, color = "var(--ink)" }) {
  const box = {
    background: "var(--surface)",
    border: "1px solid var(--line)",
    borderLeft: `6px solid ${color}`,
    borderRadius: 14,
    padding: "1rem 1.25rem",
    flex: "1 1 180px",
  };
  const valueStyle = {
    fontFamily: "var(--font-display)",
    fontSize: "1.9rem",
    fontWeight: 800,
    color,
    margin: "0.2rem 0 0",
  };
  return (
    <div style={box}>
      <span style={{ color: "var(--muted)", fontSize: "0.9rem" }}>{label}</span>
      <p style={valueStyle}>{value}</p>
    </div>
  );
}
