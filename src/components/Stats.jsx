export default function Stats({ todos, categories }) {
  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const active = total - completed;

  return (
    <div>
      <p>Total: {total}</p>
      <p>Completed: {completed}</p>
      <p>Active: {active}</p>

      <h4 className="mt-2">By Category:</h4>
      {categories.map((cat) => {
        const count = todos.filter((t) => t.category === cat).length;
        return (
          <p key={cat}>
            {cat}: {count}
          </p>
        );
      })}
    </div>
  );
}