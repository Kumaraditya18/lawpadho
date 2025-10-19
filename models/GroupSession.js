import mongoose from "mongoose";

const groupSessionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    platform: { type: String, enum: ["Zoom", "Jitsi", "BigBlueButton"], default: "Zoom" },
    sessionLink: { type: String },
    recordingLink: { type: String },
    date: { type: Date, required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.model("GroupSession", groupSessionSchema);
