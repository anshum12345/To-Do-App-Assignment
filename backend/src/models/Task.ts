import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema({
  title: String,
  description: String,
  deadline: Date,
  priority: String,
  completed: { type: Boolean, default: false },
  userId: mongoose.Schema.Types.ObjectId
});

export default mongoose.model("Task", TaskSchema);
