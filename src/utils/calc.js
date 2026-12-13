export const CATEGORIES = ["Food", "Rent", "Travel", "Utilities", "Fun", "Other"];

export const formatMoney = (n) =>
  "₹" + Number(n).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const round2 = (n) => Math.round(n * 100) / 100;

// Net balance per member: positive = is owed money, negative = owes money.
export function computeBalances(members, expenses) {
  const map = Object.fromEntries(members.map((m) => [m.id, 0]));

  expenses.forEach((e) => {
    const share = e.amount / e.splitAmong.length;
    if (e.paidBy in map) map[e.paidBy] += e.amount;
    e.splitAmong.forEach((id) => {
      if (id in map) map[id] -= share;
    });
  });

  return members.map((m) => ({ ...m, balance: round2(map[m.id]) }));
}

// Greedy settle-up: fewest payments that clear every balance.
export function computeSettlements(balances) {
  const creditors = balances
    .filter((b) => b.balance > 0.009)
    .map((b) => ({ ...b }))
    .sort((a, b) => b.balance - a.balance);
  const debtors = balances
    .filter((b) => b.balance < -0.009)
    .map((b) => ({ ...b, balance: -b.balance }))
    .sort((a, b) => b.balance - a.balance);

  const payments = [];
  let i = 0;
  let j = 0;
  while (i < debtors.length && j < creditors.length) {
    const amount = round2(Math.min(debtors[i].balance, creditors[j].balance));
    payments.push({ from: debtors[i], to: creditors[j], amount });
    debtors[i].balance = round2(debtors[i].balance - amount);
    creditors[j].balance = round2(creditors[j].balance - amount);
    if (debtors[i].balance < 0.01) i++;
    if (creditors[j].balance < 0.01) j++;
  }
  return payments;
}
