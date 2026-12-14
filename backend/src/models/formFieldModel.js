import mongoose from "mongoose";

const FIELD_TYPES = [
  "text",
  "textarea",
  "email",
  "phone",
  "number",
  "dropdown",
  "radio",
  "checkbox",
  "date",
];

const formFieldSchema = new mongoose.Schema(
  {
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
      index: true,
    },
    label: { type: String, required: true, trim: true },
    fieldKey: { type: String, required: true, trim: true },
    type: { type: String, enum: FIELD_TYPES, required: true },
    required: { type: Boolean, default: false },
    placeholder: { type: String, default: "" },
    options: { type: [String], default: [] }, // for dropdown/radio/checkbox
    order: { type: Number, default: 0 },
    validation: {
      min: { type: Number },
      max: { type: Number },
      minLength: { type: Number },
      maxLength: { type: Number },
      pattern: { type: String },
    },
  },
  { timestamps: true }
);

formFieldSchema.index({ eventId: 1, order: 1 });
formFieldSchema.index({ eventId: 1, fieldKey: 1 }, { unique: true });

export const FIELD_TYPES_LIST = FIELD_TYPES;
export default mongoose.model("FormField", formFieldSchema);