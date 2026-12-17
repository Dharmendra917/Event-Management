import { z } from "zod";

export const registrationSchema = z.object({
  ticketCategoryId: z.string().min(1, "Ticket category is required"),
  answers: z.record(z.any()).default({}),
});