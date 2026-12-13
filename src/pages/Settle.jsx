import { useMemo } from "react";
import Card from "../components/Card";
import Button from "../components/Button";
import BalanceList from "../components/BalanceList";
import SettlementList from "../components/SettlementList";
import { computeBalances, computeSettlements } from "../utils/calc";

export default function Settle({ members, expenses, onReset }) {
  const balances = useMemo(() => computeBalances(members, expenses), [members, expenses]);
  const payments = useMemo(() => computeSettlements(balances), [balances]);

  const handleReset = () => {
    if (window.confirm("Clear all people and expenses?")) onReset();
  };

  return (
    <div className="stack">
      <h1>Settle up</h1>
      <Card title="Suggested payments">
        <SettlementList payments={payments} />
      </Card>
      <Card title="Current balances">
        {members.length ? <BalanceList balances={balances} /> : <p className="muted">No people yet.</p>}
      </Card>
      <div><Button variant="danger" onClick={handleReset}>Start over</Button></div>
    </div>
  );
}
