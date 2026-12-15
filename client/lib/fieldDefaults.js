export const FIELD_TYPES = [
  { value: "text", label: "Short text" },
  { value: "textarea", label: "Long text" },
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone" },
  { value: "number", label: "Number" },
  { value: "dropdown", label: "Dropdown" },
  { value: "radio", label: "Radio" },
  { value: "checkbox", label: "Checkbox" },
  { value: "date", label: "Date" },
];

export const CHOICE_TYPES = ["dropdown", "radio", "checkbox"];

export const COMMON_PRESETS = [
  { label: "Full Name", fieldKey: "fullName", type: "text", required: true },
  { label: "Email", fieldKey: "email", type: "email", required: true },
  { label: "Phone", fieldKey: "phone", type: "phone", required: false },
  { label: "College / University", fieldKey: "college", type: "text", required: false },
  { label: "Course / Branch", fieldKey: "course", type: "text", required: false },
  { label: "Year of Study", fieldKey: "year", type: "dropdown", options: ["1st", "2nd", "3rd", "4th"], required: false },
  { label: "Company", fieldKey: "company", type: "text", required: false },
  { label: "Designation", fieldKey: "designation", type: "text", required: false },
  { label: "Age", fieldKey: "age", type: "number", required: false },
  { label: "Gender", fieldKey: "gender", type: "radio", options: ["Male", "Female", "Other"], required: false },
  { label: "Address", fieldKey: "address", type: "textarea", required: false },
];

export function makeDefaultField() {
  return {
    _tempId: `new-${Date.now()}`,
    label: "",
    fieldKey: "",
    type: "text",
    required: false,
    placeholder: "",
    options: [],
    validation: {},
  };
}