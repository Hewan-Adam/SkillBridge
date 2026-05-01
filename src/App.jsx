import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import FilterBar from "./components/FilterBar";
import Stats from "./components/Stats";
import Section from "./components/section";

const categories = ["Work", "Personal", "Shopping", "Health"];

export default function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("All");

  const addTodo = (text, category) => {
    const newTodo = {
      id: Date.now(),
      text,
      category,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "Active") return !todo.completed;
    if (filter === "Completed") return todo.completed;
    if (categories.includes(filter)) return todo.category === filter;
    return true;
  });

  return (
    <div className="p-4 max-w-xl mx-auto">
      <Section title="Add Task">
        <TodoForm onAdd={addTodo} categories={categories} />
      </Section>

      <Section title="Filters">
        <FilterBar
          filter={filter}
          setFilter={setFilter}
          categories={categories}
        />
      </Section>

      <Section title="Tasks">
        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />
      </Section>

      <Section title="Statistics">
        <Stats todos={todos} categories={categories} />
      </Section>
    </div>
  );
}