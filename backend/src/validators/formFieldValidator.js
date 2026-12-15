import { z } from "zod";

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

export const formFieldSchema = z.object({
  label: z.string().min(1, "Label is required"),
  fieldKey: z
    .string()
    .min(1, "Field key is required")
    .regex(/^[a-zA-Z][a-zA-Z0-9_]*$/, "Use letters, numbers, underscore only"),
  type: z.enum(FIELD_TYPES),
  required: z.boolean().default(false),
  placeholder: z.string().optional().default(""),
  options: z.array(z.string()).optional().default([]),
  order: z.coerce.number().min(0).default(0),
  validation: z
    .object({
      min: z.number().optional(),
      max: z.number().optional(),
      minLength: z.number().optional(),
      maxLength: z.number().optional(),
      pattern: z.string().optional(),
    })
    .optional()
    .default({}),
});

export const formFieldsArraySchema = z.object({
  fields: z.array(formFieldSchema),
});