import mongoose from "mongoose";

const chatSchema = new mongoose.Schema(
  {
    itemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Item"
    },
    users: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      }
    ],
    isClosed: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model("Chat", chatSchema);
