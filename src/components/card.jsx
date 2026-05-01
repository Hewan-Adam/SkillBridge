export default function Card({ children, className = "" }) {
  return (
    <div className={`shadow p-4 rounded bg-white ${className}`}>
      {children}
    </div>
  );
}