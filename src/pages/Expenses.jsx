import Card from "../components/Card";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import EmptyState from "../components/EmptyState";

export default function Expenses({ members, expenses, onAdd, onDelete }) {
  if (members.length < 2)
    return (
      <EmptyState
        message="You need at least two people before adding expenses."
        to="/members"
        action="Add people"
      />
    );

  return (
    <div className="stack">
      <h1>Expenses</h1>
      <Card title="New expense">
        {/* key forces the form to reset its defaults when the member list changes */}
        <ExpenseForm key={members.map((m) => m.id).join()} members={members} onAdd={onAdd} />
      </Card>
      <Card title={`History (${expenses.length})`}>
        {expenses.length === 0 ? (
          <p className="muted">No expenses yet. Add your first one above.</p>
        ) : (
          <ExpenseList expenses={expenses} members={members} onDelete={onDelete} />
        )}
      </Card>
    </div>
  );
}
