import mongoose from "mongoose";

const thesisSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    files: [{ type: String }],
    price: { type: Number, default: 0 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.model("ThesisService", thesisSchema);
