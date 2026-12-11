import { useRef, useState } from "react";
import { RiImageAddLine, RiCloseLine } from "@remixicon/react";

export default function ImageUploadField({ label, name, preview, onChange }) {
  const inputRef = useRef(null);
  const [localPreview, setLocalPreview] = useState(preview || "");

  function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setLocalPreview(URL.createObjectURL(file));
    onChange(name, file);
  }

  function clear() {
    setLocalPreview("");
    onChange(name, null);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-slate-700">{label}</label>

      {localPreview ? (
        <div className="relative overflow-hidden rounded-xl border border-slate-200">
          <img src={localPreview} alt={label} className="h-48 w-full object-cover" />
          <button
            type="button"
            onClick={clear}
            className="absolute right-2 top-2 rounded-full bg-white/90 p-1.5 text-slate-700 shadow hover:bg-rose-50 hover:text-rose-700"
            aria-label="Remove image"
          >
            <RiCloseLine size={18} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex h-48 w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 text-slate-500 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600"
        >
          <RiImageAddLine size={28} />
          <span className="text-sm font-medium">Click to upload</span>
          <span className="text-xs text-slate-400">PNG, JPG up to 5 MB</span>
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFile}
        className="hidden"
      />
    </div>
  );
}