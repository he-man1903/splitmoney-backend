const mongoose = require("mongoose");

const balanceSchema = new mongoose.Schema({
  fromUser: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  toUser: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  amount: Number
});

balanceSchema.index({ fromUser: 1, toUser: 1 }, { unique: true });

module.exports = mongoose.model("Balance", balanceSchema);

