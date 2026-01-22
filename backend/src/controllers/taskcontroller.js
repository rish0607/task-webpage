import { pool } from "../config/db.js";

export const getTasks = async (req, res) => {
  const result = await pool.query(
    "SELECT id, title, created_at FROM tasks WHERE user_id=$1 ORDER BY created_at DESC",
    [req.user.id]
  );
  res.json(result.rows);
};

export const createTask = async (req, res) => {
  try {
    const { title } = req.body;

    const result = await pool.query(
      "INSERT INTO tasks (title, user_id) VALUES ($1, $2) RETURNING id, title, created_at",
      [title, req.user.id]
    );

    res.json(result.rows[0]); 
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create task" });
  }
};


export const deleteTask = async (req, res) => {
  await pool.query(
    "DELETE FROM tasks WHERE id=$1 AND user_id=$2",
    [req.params.id, req.user.id]
  );
  res.json({ success: true });
};

export const updateTask = async (req, res) => {
  const { title } = req.body;

  const result = await pool.query(
    "UPDATE tasks SET title=$1 WHERE id=$2 AND user_id=$3 RETURNING *",
    [title, req.params.id, req.user.id]
  );

  res.json(result.rows[0]);
};
