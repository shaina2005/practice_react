import practiceSchema from "../model/practiceModel.js";

export const getAll = async (req, res) => {
  try {
    const allItems = await practiceSchema.find();
    if (!allItems) {
      return res
        .status(404)
        .json({ message: "Can't Find data. Try Again Later" });
    }

    res.status(200).json(allItems);
  } catch (error) {
    res.status(500).json({ message: "Error fetching Data :" + error.message });
  }
};

export const addNew = async (req, res) => {
  try {
    const { id, task, status } = req.body;
    const alreadyExists = await practiceSchema.find({ id });
    if (alreadyExists.length > 0) {
      return res
        .status(200)
        .json({ message: "Already exists . Try new Id", color: "blue" });
    }
    if (!id || !task || !status) {
      return res.status(400).json({
        message: "All fields are required. Enter All",
        color: "yellow",
      });
    }
    const newTask = { id, task, status };
    await practiceSchema.create(newTask);

    return res
      .status(201)
      .json({ message: "Added succesfully", color: "green" });
  } catch (error) {
    console.log("Error occcured", error.message);
    return res.status(500).json({ message: "Error occured. Try again later" });
  }
};

export const editTask = async (req, res) => {
  const { id, task, status } = req.body;

  try {
    const exists = await practiceSchema.find({ id });
    if (!exists) {
      return res.status(404).json({ message: "Item not found", color: "red" });
    }
    if (!id || !task || !status) {
      return res
        .status(200)
        .json({ message: "All fields are required", color: "red" });
    }

    const updated = await practiceSchema.updateOne(
      { id },
      { $set: { task, status } }
    );
    if (updated.modifiedCount > 0) {
      return res
        .status(200)
        .json({ message: "Updated successfully", color: "green" });
    } else {
      return res.status(200).json({ message: "Update Failed", color: "red" });
    }
  } catch (error) {
    console.log("Error occcured", error.message);
    return res.status(200).json({ message: "Error occured. Try again later" });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const exists = await practiceSchema.find({ id });
    if (!exists) {
      return res.status(404).json({ message: "Not found" });
    }

    const del = await practiceSchema.deleteOne({ id });
    if (del.deletedCount > 0) {
      return res
        .status(200)
        .json({ message: "Deleted successfully", color: "green" });
    } else {
      return res.status(200).json({ message: "Failed to delete" });
    }
  } catch (error) {
    console.log("Error in deleteTask backend : ", error.message);
    return res.status(500).json({ message: "Delete failed" });
  }
};
