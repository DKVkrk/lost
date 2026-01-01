import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    type: { type: String, enum: ["Lost", "Found"], required: true },
    image: String,
    hiddenProof: String,
    location: String,
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    claimedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    status: { type: String, default: "Available" }
  },
  { timestamps: true }
);

export default mongoose.model("Item", itemSchema);
