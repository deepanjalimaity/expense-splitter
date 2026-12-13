import { useMemo, useState } from "react";
import ExpenseItem from "./ExpenseItem";
import { CATEGORIES } from "../utils/calc";

export default function ExpenseList({ expenses, members, onDelete }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  // filter -> sort, recalculated only when inputs change
  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return expenses
      .filter((e) => category === "All" || e.category === category)
      .filter((e) => e.title.toLowerCase().includes(q))
      .sort((a, b) => {
        if (sortBy === "highest") return b.amount - a.amount;
        if (sortBy === "lowest") return a.amount - b.amount;
        return new Date(b.date) - new Date(a.date);
      });
  }, [expenses, search, category, sortBy]);

  const nameOf = (id) => members.find((m) => m.id === id)?.name ?? "Unknown";

  return (
    <div className="stack">
      <div className="toolbar">
        <input
          type="search"
          placeholder="Search expenses"
          aria-label="Search expenses"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select aria-label="Filter by category" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>All</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select aria-label="Sort expenses" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="newest">Newest first</option>
          <option value="highest">Highest amount</option>
          <option value="lowest">Lowest amount</option>
        </select>
      </div>

      {visible.length === 0 ? (
        <p className="muted">No expenses match your filters.</p>
      ) : (
        <ul className="expense-list">
          {visible.map((e) => (
            <ExpenseItem key={e.id} expense={e} payerName={nameOf(e.paidBy)} onDelete={onDelete} />
          ))}
        </ul>
      )}
    </div>
  );
}
