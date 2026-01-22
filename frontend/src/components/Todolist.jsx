import { useEffect, useState } from "react";
import api from "../services/api";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    api.get("/todos").then(setTodos);
  }, []);

  const addTodo = async () => {
    if (!title.trim()) return;

    const todo = await api.post("/todos", { title });
    setTodos([...todos, todo]);
    setTitle("");
  };

  const deleteTodo = async (id) => {
    await api.delete(`/todos/${id}`);
    setTodos(todos.filter((t) => t.id !== id));
  };

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title">Tasks</h5>

        {/* Add task */}
        <div className="input-group mb-3">
          <input
            className="form-control"
            placeholder="New task name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button className="btn btn-primary" onClick={addTodo}>
            Add
          </button>
        </div>

        {/* Task table */}
        <table className="table table-hover">
          <thead className="table-light">
            <tr>
              <th>Task Name</th>
              <th>Completion Date</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>

          <tbody>
            {todos.map((todo) => (
              <tr key={todo.id}>
                <td>{todo.title}</td>
                <td>{todo.completed ? "Completed" : "-"}</td>
                <td className="text-end">
                  <i
                    className="bi bi-pencil-square me-3 text-primary"
                    style={{ cursor: "pointer" }}
                    title="Edit"
                  ></i>

                  <i
                    className="bi bi-trash text-danger"
                    style={{ cursor: "pointer" }}
                    title="Delete"
                    onClick={() => deleteTodo(todo.id)}
                  ></i>
                </td>
              </tr>
            ))}

            {todos.length === 0 && (
              <tr>
                <td colSpan="3" className="text-center text-muted">
                  No tasks yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TodoList;
