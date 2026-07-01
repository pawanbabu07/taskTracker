import express from "express";
import cors from "cors";
import taskRoutes from "./routes/taskRoutes.js";

const app = express();

app.use(cors({
  origin: "*",
  credentials: true
}));
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Task Tracker API Running",
  });
});

// Routes
app.use("/api/tasks", taskRoutes);

export default app;