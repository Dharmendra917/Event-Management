import { useEffect, useState } from "react";
import { formApi } from "../../lib/formApi.js";
import { makeDefaultField } from "../../lib/fieldDefaults.js"

export function useFormBuilder(eventId) {
  const [fields, setFields] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await formApi.getFields(eventId);
      setFields(data);
    } catch (err) {
      setError(err.message || "Failed to load form fields");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [eventId]);

  function addField(preset) {
    setFields((prev) => [...prev, preset || { ...makeDefaultField() }]);
  }

  function removeField(index) {
    setFields((prev) => prev.filter((_, i) => i !== index));
  }

  function moveField(index, direction) {
    setFields((prev) => {
      const next = [...prev];
      const target = direction === "up" ? index - 1 : index + 1;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  function updateField(index, patch) {
    setFields((prev) =>
      prev.map((f, i) => (i === index ? { ...f, ...patch } : f))
    );
  }

  async function save() {
    setSaving(true);
    setError(null);
    try {
      const payload = fields.map((f, idx) => ({
        label: f.label,
        fieldKey: f.fieldKey,
        type: f.type,
        required: f.required,
        placeholder: f.placeholder,
        options: f.options,
        order: idx,
        validation: f.validation,
      }));
      const saved = await formApi.saveFields(eventId, payload);
      setFields(saved);
      return true;
    } catch (err) {
      setError(err.message || "Failed to save");
      return false;
    } finally {
      setSaving(false);
    }
  }

  return {
    fields,
    loading,
    saving,
    error,
    addField,
    removeField,
    moveField,
    updateField,
    save,
    reload: load,
  };
}
