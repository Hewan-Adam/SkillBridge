export default function Button({
  children,
  onClick,
  variant = "primary",
  type = "button",
}) {
  const styles = {
    primary: "bg-blue-500 text-white px-3 py-1 rounded",
    secondary: "bg-gray-300 px-3 py-1 rounded",
    danger: "bg-red-500 text-white px-3 py-1 rounded",
  };

  return (
    <button type={type} onClick={onClick} className={styles[variant]}>
      {children}
    </button>
  );
}