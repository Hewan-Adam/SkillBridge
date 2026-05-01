import Button from "./button";

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="flex justify-between items-center border p-2 rounded">
      <div>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />

        <span className={todo.completed ? "line-through ml-2" : "ml-2"}>
          {todo.text}
        </span>

        <span className="ml-2 text-sm text-gray-500">
          ({todo.category})
        </span>
      </div>

      <Button variant="danger" onClick={() => onDelete(todo.id)}>
        Delete
      </Button>
    </div>
  );
}