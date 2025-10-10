import mongoose from "mongoose";
import { practice } from "../database/practice.js";

const mySchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
    },
    task: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const practiceSchema =  practice.model("practiceSchema", mySchema);
export default practiceSchema;
