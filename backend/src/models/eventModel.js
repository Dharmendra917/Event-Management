import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    orgId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, required: true },
    description: { type: String, default: "" },
    category: { type: String, default: "" },
    eventDate: { type: Date },
    startTime: { type: String, default: "" },
    endTime: { type: String, default: "" },
    venue: { type: String, default: "" },
    mode: { type: String, enum: ["online", "offline"], default: "offline" },
    bannerUrl: { type: String, default: "" },
    logoUrl: { type: String, default: "" },
    bannerFileId: { type: String, default: "" },
    logoFileId: { type: String, default: "" },
    organizerDetails: { type: String, default: "" },
    contactInfo: { type: String, default: "" },
    status: {
      type: String,
      enum: ["draft", "published", "closed", "cancelled"],
      default: "draft",
      index: true,
    },
    theme: {
      primaryColor: { type: String, default: "#4f46e5" },
      font: { type: String, default: "Inter" },
    },
    regStartDate: { type: Date },
    regEndDate: { type: Date },
    maxRegistrations: { type: Number, default: 0 }, // 0 = unlimited
    landingPageData: {
      type: mongoose.Schema.Types.Mixed,
      default: {}, // Default empty object,
    },
  },
  { timestamps: true },
);

eventSchema.index({ orgId: 1, createdAt: -1 });

export default mongoose.model("Event", eventSchema);
