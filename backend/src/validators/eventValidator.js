import { z } from "zod";

export const createEventSchema = z.object({
  name: z.string().min(2, "Event name must be at least 2 characters"),
  description: z.string().optional().default(""),
  category: z.string().optional().default(""),
  eventDate: z.string().min(1, "Event date is required"),
  startTime: z.string().optional().default(""),
  endTime: z.string().optional().default(""),
  venue: z.string().optional().default(""),
  mode: z.enum(["online", "offline"]).default("offline"),
  organizerDetails: z.string().optional().default(""),
  contactInfo: z.string().optional().default(""),
  maxRegistrations: z.coerce.number().min(0).optional().default(0),
  regStartDate: z.string().optional(),
  regEndDate: z.string().optional(),
});

export const updateEventSchema = createEventSchema.partial();