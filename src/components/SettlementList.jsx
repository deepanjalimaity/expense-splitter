import { formatMoney } from "../utils/calc";

export default function SettlementList({ payments }) {
  if (payments.length === 0) return <p className="muted">Everyone is square. Nothing to pay.</p>;
  return (
    <ul className="settle-list">
      {payments.map((p, i) => (
        <li key={i} className="settle-row">
          <span><strong>{p.from.name}</strong> pays <strong>{p.to.name}</strong></span>
          <span className="settle-amount">{formatMoney(p.amount)}</span>
        </li>
      ))}
    </ul>
  );
}
