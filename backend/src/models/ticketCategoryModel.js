import mongoose from "mongoose";

const ticketCategorySchema = new mongoose.Schema(
  {
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    quantity: { type: Number, required: true, min: 1 },
    seatsBooked: { type: Number, default: 0, min: 0 },
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ticketCategorySchema.index({ eventId: 1, order: 1 });
ticketCategorySchema.index({ eventId: 1, name: 1 }, { unique: true });

export default mongoose.model("TicketCategory", ticketCategorySchema);