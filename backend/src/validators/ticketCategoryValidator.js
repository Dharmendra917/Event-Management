import { z } from "zod";

export const ticketCategorySchema = z.object({
  name: z.string().min(1, "Category name is required").trim(),
  description: z.string().optional().default(""),
  quantity: z.coerce.number().min(1, "Quantity must be at least 1"),
  isActive: z.boolean().default(true),
  order: z.coerce.number().min(0).default(0),
});

export const ticketCategoriesArraySchema = z.object({
  categories: z.array(ticketCategorySchema),
});

export const registrationWindowSchema = z.object({
  regStartDate: z.string().optional(),
  regEndDate: z.string().optional(),
  maxRegistrations: z.coerce.number().min(0).default(0),
});