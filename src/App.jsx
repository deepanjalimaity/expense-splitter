import { Routes, Route } from "react-router-dom";
import useLocalStorage from "./hooks/useLocalStorage";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Members from "./pages/Members";
import Expenses from "./pages/Expenses";
import Settle from "./pages/Settle";
import NotFound from "./pages/NotFound";

export default function App() {
  // Single source of truth – lifted state, passed down as props.
  const [members, setMembers] = useLocalStorage("se-members", []);
  const [expenses, setExpenses] = useLocalStorage("se-expenses", []);

  const addMember = (name) =>
    setMembers((prev) => [...prev, { id: crypto.randomUUID(), name }]);

  const removeMember = (id) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
    // Drop expenses that involve the removed member so balances stay valid.
    setExpenses((prev) =>
      prev.filter((e) => e.paidBy !== id && !e.splitAmong.includes(id))
    );
  };

  const addExpense = (expense) =>
    setExpenses((prev) => [{ id: crypto.randomUUID(), ...expense }, ...prev]);

  const deleteExpense = (id) =>
    setExpenses((prev) => prev.filter((e) => e.id !== id));

  const resetAll = () => {
    setMembers([]);
    setExpenses([]);
  };

  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Dashboard members={members} expenses={expenses} />} />
          <Route
            path="/members"
            element={<Members members={members} onAdd={addMember} onRemove={removeMember} />}
          />
          <Route
            path="/expenses"
            element={
              <Expenses
                members={members}
                expenses={expenses}
                onAdd={addExpense}
                onDelete={deleteExpense}
              />
            }
          />
          <Route
            path="/settle"
            element={<Settle members={members} expenses={expenses} onReset={resetAll} />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}
