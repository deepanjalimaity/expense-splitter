import { useMemo } from "react";
import StatCard from "../components/StatCard";
import Card from "../components/Card";
import BalanceList from "../components/BalanceList";
import EmptyState from "../components/EmptyState";
import { computeBalances, formatMoney } from "../utils/calc";

export default function Dashboard({ members, expenses }) {
  const balances = useMemo(() => computeBalances(members, expenses), [members, expenses]);
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  const byCategory = useMemo(() => {
    const totals = expenses.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    }, {});
    return Object.entries(totals).sort((a, b) => b[1] - a[1]);
  }, [expenses]);

  if (members.length < 2)
    return (
      <EmptyState
        message="Add at least two people to start splitting expenses."
        to="/members"
        action="Add people"
      />
    );

  return (
    <div className="stack">
      <h1>Overview</h1>
      <div className="stats">
        <StatCard label="Total spent" value={formatMoney(total)} color="var(--green)" />
        <StatCard label="Expenses" value={expenses.length} color="var(--amber)" />
        <StatCard label="People" value={members.length} color="var(--ink)" />
      </div>
      <div className="grid-2 align-start">
        <Card title="Who owes what">
          <BalanceList balances={balances} />
        </Card>
        <Card title="Spending by category">
          {byCategory.length === 0 ? (
            <p className="muted">No expenses yet.</p>
          ) : (
            <ul className="bars">
              {byCategory.map(([cat, amt]) => (
                <li key={cat}>
                  <div className="bar-label"><span>{cat}</span><span>{formatMoney(amt)}</span></div>
                  <div className="bar"><div style={{ width: `${(amt / total) * 100}%` }} /></div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
