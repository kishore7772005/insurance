const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }, // plain for now (no hashing per requirements)
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);
