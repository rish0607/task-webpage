import { useEffect, useState } from "react";
import api from "../services/api";

const TodoList = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState("");

  // Fetch tasks on load
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const tasks = await api.get("/tasks");
      console.log("TASKS:", tasks);
      setTasks(Array.isArray(tasks) ? tasks : []);
    } catch (err) {
      console.error("Fetch tasks failed", err);
      setTasks([]);
    }
  };

  const addTask = async () => {
    console.log("ADD BUTTON CLICKED", newTask);
    if (!newTask.trim()) return;

    try {
      const task = await api.post("/tasks", { title: newTask });
      console.log("API RESPONSE:", task);

      if (task?.id) {
        setTasks((prev) => [task, ...prev]);
        setNewTask("");
      } else {
        console.error("Invalid task response", task);
      }
    } catch (err) {
      console.error("Add task failed", err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  const startEdit = (task) => {
    setEditId(task.id);
    setEditValue(task.title);
  };

  const saveEdit = async (id) => {
    try {
      const updated = await api.put(`/tasks/${id}`, {
        title: editValue,
      });

      setTasks((prev) =>
        prev.map((t) => (t.id === id ? updated : t))
      );
      setEditId(null);
    } catch (err) {
      console.error("Edit failed", err);
    }
  };

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="mb-3">Tasks</h5>

        {/* Add Task */}
        <div className="d-flex gap-2 mb-3">
          <input
            className="form-control"
            placeholder="New task name"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button className="btn btn-primary" onClick={addTask}>
            Add
          </button>
        </div>

        {/* Task Table */}
        <table className="table">
          <thead>
            <tr>
              <th>Task Name</th>
              <th>Created Date</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>

          <tbody>
            {Array.isArray(tasks) && tasks.length === 0 && (
              <tr>
                <td colSpan="3" className="text-center text-muted">
                  No tasks yet
                </td>
              </tr>
            )}

            {Array.isArray(tasks) &&
              tasks.map((task) => (
                <tr key={task.id}>
                  <td>
                    {editId === task.id ? (
                      <input
                        className="form-control"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                      />
                    ) : (
                      task.title
                    )}
                  </td>

                  <td>
                    {task.created_at
                      ? new Date(task.created_at).toLocaleDateString()
                      : "-"}
                  </td>

                  <td className="text-end">
                    {editId === task.id ? (
                      <button
                        className="btn btn-sm btn-success me-2"
                        onClick={() => saveEdit(task.id)}
                      >
                        Save
                      </button>
                    ) : (
                      <button
                        className="btn btn-sm btn-outline-secondary me-2"
                        onClick={() => startEdit(task)}
                      >
                        ✏️
                      </button>
                    )}

                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => deleteTask(task.id)}
                    >
                      🗑
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TodoList;
