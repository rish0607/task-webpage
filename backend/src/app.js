import express from "express";
import cors from "cors";

import authRoutes from "./routes/authroutes.js";
import taskRoutes from "./routes/taskroutes.js";
import profileRoutes from "./routes/profileroutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log("INCOMING REQUEST:", req.method, req.url);
  next();
});

app.use("/api/auth",authRoutes);
app.use("/api/tasks",taskRoutes);
app.use("/api/profile",profileRoutes);


export default app;

