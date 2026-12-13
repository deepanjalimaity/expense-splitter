import { useState } from "react";
import Button from "./Button";
import { CATEGORIES } from "../utils/calc";

const today = () => new Date().toISOString().slice(0, 10);

export default function ExpenseForm({ members, onAdd }) {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    paidBy: members[0]?.id ?? "",
    category: CATEGORIES[0],
    date: today(),
  });
  const [splitAmong, setSplitAmong] = useState(members.map((m) => m.id));
  const [error, setError] = useState("");

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const toggleMember = (id) =>
    setSplitAmong((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const handleSubmit = (e) => {
    e.preventDefault();
    const amount = parseFloat(form.amount);
    if (!form.title.trim()) return setError("Give the expense a title.");
    if (!(amount > 0)) return setError("Amount must be greater than zero.");
    if (splitAmong.length === 0) return setError("Pick at least one person to split with.");

    onAdd({ ...form, title: form.title.trim(), amount, splitAmong });
    setForm({ ...form, title: "", amount: "" });
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="stack">
      <div className="grid-2">
        <div className="field">
          <label htmlFor="title">What was it for?</label>
          <input id="title" value={form.title} onChange={update("title")} placeholder="Dinner at Barbeque Nation" />
        </div>
        <div className="field">
          <label htmlFor="amount">Amount (₹)</label>
          <input id="amount" type="number" min="0" step="0.01" value={form.amount} onChange={update("amount")} />
        </div>
        <div className="field">
          <label htmlFor="paidBy">Paid by</label>
          <select id="paidBy" value={form.paidBy} onChange={update("paidBy")}>
            {members.map((m) => (
              <option key={m.id} value={m.id}>{m.name}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="category">Category</label>
          <select id="category" value={form.category} onChange={update("category")}>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="date">Date</label>
          <input id="date" type="date" value={form.date} onChange={update("date")} />
        </div>
      </div>

      <fieldset className="field">
        <legend>Split equally between</legend>
        <div className="chips">
          {members.map((m) => (
            <label key={m.id} className={"chip" + (splitAmong.includes(m.id) ? " on" : "")}>
              <input
                type="checkbox"
                checked={splitAmong.includes(m.id)}
                onChange={() => toggleMember(m.id)}
              />
              {m.name}
            </label>
          ))}
        </div>
      </fieldset>

      {error && <small className="error">{error}</small>}
      <Button type="submit">Add expense</Button>
    </form>
  );
}
