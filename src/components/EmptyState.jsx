import { Link } from "react-router-dom";

export default function EmptyState({ message, to, action }) {
  return (
    <div className="empty">
      <p>{message}</p>
      {to && (
        <Link className="btn btn-primary" to={to}>
          {action}
        </Link>
      )}
    </div>
  );
}
