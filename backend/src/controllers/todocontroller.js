import { pool } from "../config/db.js";

export const getTodos = async (req, res) => {
  const todos = await pool.query(
    "SELECT * FROM todos WHERE user_id=$1",
    [req.user.id]
  );
  res.json(todos.rows);
};

export const createTodo = async (req, res) => {
  const { title } = req.body;
  const todo = await pool.query(
    "INSERT INTO todos(title,user_id) VALUES($1,$2) RETURNING *",
    [title, req.user.id]
  );
  res.json(todo.rows[0]);
};

export const updateTodo = async (req, res) => {
  const { completed } = req.body;
  await pool.query(
    "UPDATE todos SET completed=$1 WHERE id=$2 AND user_id=$3",
    [completed, req.params.id, req.user.id]
  );
  res.json({ message: "Updated" });
};

export const deleteTodo = async (req, res) => {
  await pool.query(
    "DELETE FROM todos WHERE id=$1 AND user_id=$2",
    [req.params.id, req.user.id]
  );
  res.json({ message: "Deleted" });
};
