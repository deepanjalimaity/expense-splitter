# SplitEasy – Shared Expense Splitter (React)

Track shared expenses in a group and see the fewest payments needed to settle up.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
```

## Concepts demonstrated
| Concept | Where |
|---|---|
| Component-based architecture | `src/components`, `src/pages` |
| JSX | every `.jsx` file |
| Props | `App` → pages → components (`ExpenseItem`, `BalanceList`, ...) |
| State + hooks | `useState` (forms, filters), `useMemo` (balances), `useEffect` (`useLocalStorage`), custom hook |
| Array operations | `map`, `filter`, `reduce`, `sort`, `find`, `some`, `includes` in `utils/calc.js`, `ExpenseList`, `Dashboard` |
| Reusable components | `Button`, `Card`, `StatCard`, `EmptyState` |
| React Router | `NavLink`, `Routes`, `Route`, `Link`, wildcard 404 in `App.jsx` |
| Styling | Global CSS (`styles/index.css`), CSS Modules (`Card.module.css`), inline styles (`StatCard.jsx`) |
| Responsive | CSS grid/flex + media query at 700px |

Data is saved in the browser's localStorage.
