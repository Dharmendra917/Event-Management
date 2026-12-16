import { useEffect, useState } from "react";
import { ticketApi } from "../../lib/ticketApi.js";
import { eventApi } from "../../lib/eventApi.js";

export function useTicketCategories(eventId) {
  const [categories, setCategories] = useState([]);
  const [windowData, setWindowData] = useState({
    regStartDate: "",
    regEndDate: "",
    maxRegistrations: 0,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const [cats, event] = await Promise.all([
        ticketApi.getCategories(eventId),
        eventApi.get(eventId),
      ]);
      setCategories(cats);
      setWindowData({
        regStartDate: event.regStartDate
          ? new Date(event.regStartDate).toISOString().slice(0, 10)
          : "",
        regEndDate: event.regEndDate
          ? new Date(event.regEndDate).toISOString().slice(0, 10)
          : "",
        maxRegistrations: event.maxRegistrations || 0,
      });
    } catch (err) {
      setError(err.message || "Failed to load ticket categories");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [eventId]);

  function addCategory() {
    setCategories((prev) => [
      ...prev,
      {
        _tempId: `new-${Date.now()}`,
        name: "",
        description: "",
        quantity: 10,
        seatsBooked: 0,
        isActive: true,
      },
    ]);
  }

  function removeCategory(index) {
    setCategories((prev) => prev.filter((_, i) => i !== index));
  }

  function updateCategory(index, patch) {
    setCategories((prev) =>
      prev.map((c, i) => (i === index ? { ...c, ...patch } : c))
    );
  }

  async function save() {
    setSaving(true);
    setError(null);
    try {
      const payload = categories.map((c, idx) => ({
        name: c.name,
        description: c.description || "",
        quantity: Number(c.quantity),
        isActive: c.isActive !== false,
        order: idx,
      }));
      const [savedCats, savedWindow] = await Promise.all([
        ticketApi.saveCategories(eventId, payload),
        ticketApi.updateRegistrationWindow(eventId, {
          regStartDate: windowData.regStartDate || undefined,
          regEndDate: windowData.regEndDate || undefined,
          maxRegistrations: Number(windowData.maxRegistrations) || 0,
        }),
      ]);
      setCategories(savedCats);
      setWindowData({
        regStartDate: savedWindow.regStartDate
          ? new Date(savedWindow.regStartDate).toISOString().slice(0, 10)
          : "",
        regEndDate: savedWindow.regEndDate
          ? new Date(savedWindow.regEndDate).toISOString().slice(0, 10)
          : "",
        maxRegistrations: savedWindow.maxRegistrations || 0,
      });
      return true;
    } catch (err) {
      setError(err.message || "Failed to save");
      return false;
    } finally {
      setSaving(false);
    }
  }

  return {
    categories,
    windowData,
    setWindowData,
    loading,
    saving,
    error,
    addCategory,
    removeCategory,
    updateCategory,
    save,
    reload: load,
  };
}