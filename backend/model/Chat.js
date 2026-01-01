const chatSchema = new mongoose.Schema({
  itemId: mongoose.Schema.Types.ObjectId,
  users: [mongoose.Schema.Types.ObjectId],
  isClosed: { type: Boolean, default: false }
});

export default mongoose.model("Chat", chatSchema);
