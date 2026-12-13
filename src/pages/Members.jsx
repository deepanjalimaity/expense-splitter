import Card from "../components/Card";
import MemberForm from "../components/MemberForm";
import Button from "../components/Button";

export default function Members({ members, onAdd, onRemove }) {
  const handleRemove = (m) => {
    if (window.confirm(`Remove ${m.name}? Expenses involving them will be deleted too.`))
      onRemove(m.id);
  };

  return (
    <div className="stack">
      <h1>People</h1>
      <Card title="Add someone to the group">
        <MemberForm existing={members} onAdd={onAdd} />
      </Card>
      <Card title={`Group (${members.length})`}>
        {members.length === 0 ? (
          <p className="muted">Nobody here yet.</p>
        ) : (
          <ul className="balance-list">
            {members.map((m) => (
              <li key={m.id} className="balance-row">
                <span className="avatar">{m.name[0].toUpperCase()}</span>
                <span className="grow">{m.name}</span>
                <Button variant="ghost" onClick={() => handleRemove(m)}>Remove</Button>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
