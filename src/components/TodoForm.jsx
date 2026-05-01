import { useState } from "react";
import Button from "./button";

export default function TodoForm({ onAdd, categories }) {
  const [text, setText] = useState("");
  const [category, setCategory] = useState(categories[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    onAdd(text, category);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="border p-2 flex-1"
        placeholder="Enter task..."
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border p-2"
      >
        {categories.map((cat) => (
          <option key={cat}>{cat}</option>
        ))}
      </select>

      <Button type="submit">Add</Button>
    </form>
  );
}