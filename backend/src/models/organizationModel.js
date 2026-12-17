import mongoose from "mongoose";

const orgSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: { type: String, trim: true },
    passwordHash: { type: String, required: true, },
    logoUrl: { type: String, default: "" },
    description: { type: String, default: "" },
    isActive: { type: Boolean, default: false },
    role: { type: String, enum: ["org", "admin"], default: "org" },
  },
  { timestamps: true }
);

export default mongoose.model("Organization", orgSchema);