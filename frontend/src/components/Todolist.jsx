import { useEffect, useState } from "react";
import api from "../services/api";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    api.get("/todos").then(setTodos);
  }, []);

  const addTodo = async () => {
    const todo = await api.post("/todos", { title });
    setTodos([...todos, todo]);
    setTitle("");
  };

  const toggle = async (id, completed) => {
    await api.put(`/todos/${id}`, { completed: !completed });
    setTodos(
      todos.map(t => t.id === id ? { ...t, completed: !completed } : t)
    );
  };

  const remove = async (id) => {
    await api.delete(`/todos/${id}`);
    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <div>
      <h4>Todos</h4>
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="New todo"
      />
      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map(t => (
          <li key={t.id}>
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => toggle(t.id, t.completed)}
            />
            {t.title}
            <button onClick={() => remove(t.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
