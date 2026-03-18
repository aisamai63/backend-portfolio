const mongoose = require("mongoose");

const ReferenceSchema = new mongoose.Schema(
  {
    firstname: { type: String, required: true },
    lastname: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, default: "" },
    position: { type: String, default: "" },
    company: { type: String, default: "" },
  },
  { timestamps: { createdAt: "created", updatedAt: "updated" } },
);

module.exports = mongoose.model("Reference", ReferenceSchema);
