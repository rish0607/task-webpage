import { pool } from "../config/db.js";

export const getProfile = async (req, res) => {
  const user = await pool.query(
    "SELECT id,name,email FROM users WHERE id=$1",
    [req.user.id]
  );
  res.json(user.rows[0]);
};

export const updateProfile = async (req, res) => {
  const { name, email } = req.body;

  await pool.query(
    "UPDATE users SET name=$1, email=$2 WHERE id=$3",
    [name, email, req.user.id]
  );

  res.json({ message: "Profile updated" });
};
