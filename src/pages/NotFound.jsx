import EmptyState from "../components/EmptyState";

export default function NotFound() {
  return <EmptyState message="That page doesn't exist." to="/" action="Back to overview" />;
}
