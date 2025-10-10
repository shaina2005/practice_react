import { data } from "react-router-dom";
import database from "../database.js";

export const getAllTasks = (req, res) => {
  res.status(200).json(database);
};
export const getByName = (req, res) => {
  const { id } = req.params;
  try {
    const exsists = database.find((item) => item.id == id);
    if (!exsists) {
      return res.status(404).json({ Message: "Not found", color: "red" });
    }
    return res.status(200).json({ message: "Found", exsists });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error occured", error: error.message });
  }
};

export const addNewTask = (req, res) => {
  const { id, title, status } = req.body;
  if (!id || !title || !status) {
    return res.json({ message: "Enter All fields", color: "yellow" });
  }

  try {
    const newTask = {
      id,
      title,
      status,
    };
    database.unshift(newTask);
    return res
      .status(200)
      .json({ message: "Task added successfully", color: "green" });
  } catch (error) {
    return res.status(500).json({ message: "Error occured", color: "red" });
  }
};

export const editTask = (req, res) => {
  const { id } = req.params;
  const { title, status } = req.body;

  try {
    const exists = database.find((item) => item.id == id);
    if (!exists) {
      return res.status(404).json({ message: "Not found", color: "red" });
    }
    exists.title = title;
    exists.status = status;

    return res
      .status(200)
      .json({ message: "Task updated successfully", color: "green" });
  } catch (error) {
    return res.status(500).json({ message: "Error occured", color: "red" });
  }
};

export const deleteTask = (req, res) => {
  const { id } = req.params;
  try {
    const exists = database.findIndex((item) => item.id == id);
    if (exists === -1) {
      return res.status(404).json({ message: "Not found", color: "red" });
    }

    database.splice(exists, 1);
    return res
      .status(200)
      .json({ message: "Deleted successfully", color: "green" });
  } catch (error) {
    return res.status(500).json({ message: "Error occured", color: "red" });
  }
};
