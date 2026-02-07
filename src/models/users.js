const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    userEmail: { type: String, required: true, unique: true },
    userFullname: { type: String, required: true },
  },
  { timestamps: true, collection: "Users" },
);

const User = mongoose.model("User", userSchema);

module.exports = User;
