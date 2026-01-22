import express from "express";
import cors from "cors";

import authRoutes from "./routes/authroutes.js";
import taskRoutes from "./routes/taskroutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth",authRoutes);
app.use("/api/auth",taskRoutes);
app.use("/api/tasks",taskRoutes);

export default app;

