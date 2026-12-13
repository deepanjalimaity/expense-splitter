import { formatMoney } from "../utils/calc";

export default function BalanceList({ balances }) {
  return (
    <ul className="balance-list">
      {balances.map((b) => {
        const state = b.balance > 0 ? "owed" : b.balance < 0 ? "owes" : "even";
        return (
          <li key={b.id} className="balance-row">
            <span className="avatar">{b.name[0].toUpperCase()}</span>
            <span className="grow">{b.name}</span>
            <span className={`balance ${state}`}>
              {state === "owed" && `gets back ${formatMoney(b.balance)}`}
              {state === "owes" && `owes ${formatMoney(-b.balance)}`}
              {state === "even" && "all settled"}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
