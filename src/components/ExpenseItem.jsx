import { formatMoney } from "../utils/calc";
import Button from "./Button";

export default function ExpenseItem({ expense, payerName, onDelete }) {
  const perHead = expense.amount / expense.splitAmong.length;
  return (
    <li className="expense">
      <div className="expense-main">
        <strong>{expense.title}</strong>
        <span className="muted">
          {payerName} paid · {expense.category} · {new Date(expense.date).toLocaleDateString("en-IN")}
        </span>
      </div>
      <div className="expense-amount">
        <strong>{formatMoney(expense.amount)}</strong>
        <span className="muted">{formatMoney(perHead)} each ({expense.splitAmong.length})</span>
      </div>
      <Button variant="ghost" onClick={() => onDelete(expense.id)} aria-label={`Delete ${expense.title}`}>
        Delete
      </Button>
    </li>
  );
}
