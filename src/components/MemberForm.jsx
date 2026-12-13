import { useState } from "react";
import Button from "./Button";

export default function MemberForm({ existing, onAdd }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return setError("Enter a name.");
    if (existing.some((m) => m.name.toLowerCase() === trimmed.toLowerCase()))
      return setError(`${trimmed} is already in the group.`);
    onAdd(trimmed);
    setName("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="row-form">
      <div className="field grow">
        <label htmlFor="member-name">Name</label>
        <input
          id="member-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Aarav"
        />
        {error && <small className="error">{error}</small>}
      </div>
      <Button type="submit">Add person</Button>
    </form>
  );
}
