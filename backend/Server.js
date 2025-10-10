import express from "express";
import cors from "cors";
import taskRoutes from "./routes/tasksRoutes.js";
import practiceRoutes from "./routes/practiceRoutes.js";
import { practice } from "./database/practice.js";
const app = express();
const PORT = 5000;

app.use(express.json());
app.use(cors());

const customMiddleware = (req, res, next) => {
  let today = new Date().toLocaleString();

  console.log(` Date  : ${today}  Method : ${req.method}  URL : ${req.url}`);
  next();
};
app.use(customMiddleware);
app.use("/tasks", taskRoutes);
app.use("/practice", practiceRoutes);
app.listen(PORT, () => {
  console.log("Server started : ", PORT);
});
