import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  title: String,
  description: String,
  userId: String
});

export default mongoose.model("Item", itemSchema);
