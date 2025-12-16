const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  chatId: mongoose.Schema.Types.ObjectId,
  sender: String,
  receiver: String,
  content: String,
  status: {
    type: String,
    enum: ["SENT", "DELIVERED", "READ"],
    default: "SENT"
  }
}, { timestamps: true });

module.exports = mongoose.model("Message", messageSchema);
