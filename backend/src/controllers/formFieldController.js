import FormField from "../models/formFieldModel.js";
import { formFieldsArraySchema } from "../validators/formFieldValidator.js";

// GET /api/events/:id/form-fields
export async function getFormFields(req, res, next) {
  try {
    const fields = await FormField.find({ eventId: req.event._id })
      .sort({ order: 1 })
      .lean();
    res.json({ success: true, data: fields });
  } catch (err) {
    next(err);
  }
}

// PUT /api/events/:id/form-fields — replace all fields
export async function saveFormFields(req, res, next) {
  try {
    const { fields } = formFieldsArraySchema.parse(req.body);
    const eventId = req.event._id;

    // Check duplicate fieldKey within the incoming list
    const keys = fields.map((f) => f.fieldKey);
    if (new Set(keys).size !== keys.length) {
      return res
        .status(400)
        .json({ success: false, message: "Duplicate field keys found" });
    }

    await FormField.deleteMany({ eventId });

    if (fields.length > 0) {
      const docs = fields.map((f, idx) => ({
        eventId,
        label: f.label,
        fieldKey: f.fieldKey,
        type: f.type,
        required: f.required,
        placeholder: f.placeholder || "",
        options: f.options || [],
        order: idx,
        validation: f.validation || {},
      }));
      await FormField.insertMany(docs);
    }

    const saved = await FormField.find({ eventId }).sort({ order: 1 }).lean();
    res.json({ success: true, data: saved });
  } catch (err) {
    next(err);
  }
}