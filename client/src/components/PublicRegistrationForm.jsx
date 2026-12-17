import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  RiArrowRightLine,
  RiLoader4Line,
  RiTicketLine,
} from "@remixicon/react";
import { registrationApi } from "../../lib/registrationApi.js";

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100";

export default function PublicRegistrationForm({
  fields,
  eventSlug,
  ticketCategories = [],
}) {
  const navigate = useNavigate();
  const [values, setValues] = useState({});
  const [selectedCategory, setSelectedCategory] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  function setValue(key, value) {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  }

  function validate() {
    const next = {};
    fields.forEach((f) => {
      const v = values[f.fieldKey];
      const isEmpty = Array.isArray(v)
        ? v.length === 0
        : v === undefined || v === null || v === "";
      if (f.required && isEmpty) {
        next[f.fieldKey] = "This field is required";
      }
      if (v && f.type === "email" && !/^\S+@\S+\.\S+$/.test(v)) {
        next[f.fieldKey] = "Invalid email";
      }
      if (v && f.type === "phone" && !/^[0-9+\-\s]{7,15}$/.test(v)) {
        next[f.fieldKey] = "Invalid phone number";
      }
    });
    if (ticketCategories.length > 0 && !selectedCategory) {
      const hasAvailableCategory = ticketCategories.some(
        (category) => category.seatsRemaining > 0,
      );
      next.category = hasAvailableCategory
        ? "Please select a ticket category"
        : "No ticket categories are currently available";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const registration = await registrationApi.submit(eventSlug, {
        ticketCategoryId: selectedCategory,
        answers: values,
      });
      toast.success("Registration successful!");
      navigate(`/registration/${registration.registrationId}`);
    } catch (err) {
      toast.error(err.message || "Failed to submit");
    } finally {
      setSubmitting(false);
    }
  }

  const noAvailableCategories =
    ticketCategories.length === 0 ||
    !ticketCategories.some((category) => category.seatsRemaining > 0);

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {ticketCategories.length > 0 && (
        <fieldset
          aria-describedby={errors.category ? "ticket-category-error" : undefined}
          className="rounded-lg border border-slate-200 bg-slate-50/80 p-2.5"
        >
          <legend className="text-xs font-bold text-slate-900">
            Choose a ticket <span className="text-rose-500">*</span>
          </legend>
          <p className="mt-0.5 text-[11px] text-slate-500">
            Select one category to continue.
          </p>
          <div className="mt-2 flex flex-col gap-1.5 sm:flex-row sm:flex-nowrap sm:gap-2">
            {ticketCategories.map((category) => {
              const isFull = category.seatsRemaining <= 0;
              const isSelected = selectedCategory === category._id;

              return (
                <label
                  key={category._id}
                  className={`relative flex min-h-16 items-start justify-between gap-1.5 rounded-md border bg-white p-2.5 transition sm:min-w-0 sm:flex-1 sm:flex-col sm:justify-between ${
                    isFull
                      ? "cursor-not-allowed border-slate-200 opacity-60"
                      : isSelected
                        ? "cursor-pointer border-indigo-500 bg-indigo-50/70 ring-1 ring-indigo-500"
                        : "cursor-pointer border-slate-200 hover:border-indigo-300 hover:shadow-sm"
                  }`}
                >
                  <input
                    className="peer sr-only"
                    type="radio"
                    name="ticketCategory"
                    value={category._id}
                    disabled={isFull}
                    checked={isSelected}
                    aria-label={`Select ${category.name} ticket category`}
                    onChange={(e) => {
                      setSelectedCategory(e.target.value);
                      setErrors((prev) => ({ ...prev, category: "" }));
                    }}
                  />
                  <span className="pointer-events-none absolute inset-0 rounded-md peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-500 peer-focus-visible:ring-offset-2" />
                  <span className="min-w-0">
                    <span className="mb-1 flex items-center gap-1.5">
                      <span
                        className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border ${
                          isSelected
                            ? "border-indigo-600 bg-indigo-600"
                            : "border-slate-300 bg-white"
                        }`}
                        aria-hidden="true"
                      >
                        {isSelected && (
                          <span className="h-1 w-1 rounded-full bg-white" />
                        )}
                      </span>
                      <span className="text-xs font-semibold text-slate-900">
                        {category.name}
                      </span>
                    </span>
                    {category.description && (
                      <span className="block pl-5 text-[11px] leading-4 text-slate-500">
                        {category.description}
                      </span>
                    )}
                  </span>
                  <span
                    className={`inline-flex shrink-0 items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                      isFull
                        ? "bg-rose-50 text-rose-700"
                        : "bg-emerald-50 text-emerald-700"
                    }`}
                  >
                    <RiTicketLine size={12} aria-hidden="true" />
                    {isFull ? "Full" : `${category.seatsRemaining} left`}
                  </span>
                </label>
              );
            })}
          </div>
          {noAvailableCategories && (
            <p className="mt-1.5 text-[11px] font-medium text-rose-700">
              {ticketCategories.length === 0
                ? "No ticket categories are available for this event."
                : "All ticket categories are currently full."}
            </p>
          )}
          {errors.category && !noAvailableCategories && (
            <p
              id="ticket-category-error"
              className="mt-1.5 text-[11px] font-medium text-rose-600"
              role="alert"
            >
              {errors.category}
            </p>
          )}
        </fieldset>
      )}

      {fields.length > 0 && (
        <section aria-labelledby="registration-details-heading">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h3
                id="registration-details-heading"
                className="text-sm font-bold text-slate-900"
              >
                Your details
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Fields marked <span className="font-semibold text-rose-500">*</span>{" "}
                are required.
              </p>
            </div>
          </div>
          <div className="grid gap-x-3 gap-y-4 sm:grid-cols-2">
            {fields.map((f) => {
              const fieldId = `registration-${f.fieldKey}`;
              const errorId = `${fieldId}-error`;
              const fieldError = errors[f.fieldKey];
              const fieldClass = `${inputClass} ${
                fieldError
                  ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100"
                  : ""
              }`;
              const isWide = ["textarea", "radio", "checkbox"].includes(f.type);

              return (
                <div
                  key={f.fieldKey}
                  className={isWide ? "sm:col-span-2" : ""}
                >
                  {f.type === "radio" || f.type === "checkbox" ? (
                    <fieldset
                      aria-describedby={fieldError ? errorId : undefined}
                      aria-required={f.required}
                    >
                      <legend className="mb-1.5 block text-xs font-semibold text-slate-700">
                        {f.label}
                        {f.required && (
                          <span className="ml-1 text-rose-500">*</span>
                        )}
                      </legend>
                      <div className="grid gap-1.5 sm:grid-cols-2">
                        {(f.options || []).map((option, i) => {
                          const current = values[f.fieldKey] || [];
                          const checked =
                            f.type === "checkbox"
                              ? current.includes(option)
                              : values[f.fieldKey] === option;

                          return (
                            <label
                              key={`${option}-${i}`}
                              className="flex min-h-10 cursor-pointer items-center gap-2.5 rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50/50"
                            >
                              <input
                                type={f.type}
                                name={f.fieldKey}
                                value={option}
                                checked={checked}
                                aria-invalid={Boolean(fieldError)}
                                aria-describedby={
                                  fieldError ? errorId : undefined
                                }
                                onChange={(e) => {
                                  if (f.type === "checkbox") {
                                    const next = checked
                                      ? current.filter((x) => x !== option)
                                      : [...current, option];
                                    setValue(f.fieldKey, next);
                                  } else {
                                    setValue(f.fieldKey, e.target.value);
                                  }
                                }}
                                className="h-4 w-4 shrink-0 accent-indigo-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                              />
                              <span>{option}</span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>
                  ) : (
                    <>
                      <label
                        htmlFor={fieldId}
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        {f.label}
                        {f.required && (
                          <span className="ml-1 text-rose-500">*</span>
                        )}
                      </label>

                      {f.type === "textarea" ? (
                        <textarea
                          id={fieldId}
                          rows={3}
                          placeholder={f.placeholder}
                          value={values[f.fieldKey] || ""}
                          onChange={(e) => setValue(f.fieldKey, e.target.value)}
                          className={fieldClass}
                          aria-required={f.required}
                          aria-invalid={Boolean(fieldError)}
                          aria-describedby={fieldError ? errorId : undefined}
                        />
                      ) : f.type === "dropdown" ? (
                        <select
                          id={fieldId}
                          value={values[f.fieldKey] || ""}
                          onChange={(e) => setValue(f.fieldKey, e.target.value)}
                          className={fieldClass}
                          aria-required={f.required}
                          aria-invalid={Boolean(fieldError)}
                          aria-describedby={fieldError ? errorId : undefined}
                        >
                          <option value="">Select an option</option>
                          {(f.options || []).map((option, i) => (
                            <option key={`${option}-${i}`} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          id={fieldId}
                          type={
                            f.type === "email"
                              ? "email"
                              : f.type === "number"
                                ? "number"
                                : f.type === "date"
                                  ? "date"
                                  : f.type === "phone"
                                    ? "tel"
                                    : "text"
                          }
                          placeholder={f.placeholder}
                          value={values[f.fieldKey] || ""}
                          onChange={(e) => setValue(f.fieldKey, e.target.value)}
                          className={fieldClass}
                          aria-required={f.required}
                          aria-invalid={Boolean(fieldError)}
                          aria-describedby={fieldError ? errorId : undefined}
                        />
                      )}
                    </>
                  )}

                  {fieldError && (
                    <p
                      id={errorId}
                      className="mt-1.5 text-xs font-medium text-rose-600"
                      role="alert"
                    >
                      {fieldError}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      <button
        type="submit"
        disabled={submitting || noAvailableCategories}
        className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200/70 transition hover:-translate-y-0.5 hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? (
          <>
            <RiLoader4Line className="animate-spin" size={18} aria-hidden="true" />
            Submitting…
          </>
        ) : noAvailableCategories ? (
          "Registration unavailable"
        ) : (
          <>
            Submit registration
            <RiArrowRightLine size={18} aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}