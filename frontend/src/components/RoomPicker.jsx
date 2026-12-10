import { useState } from "react";

// The room an item is in (Taylor, 2026-11-28: "Room", picked, so By room
// groups reliably); "Other" types one. A saved value not on the list shows
// as typed.
export default function RoomPicker({ value, options, onChange, required }) {
  const [custom, setCustom] = useState(Boolean(value) && !options.includes(value));
  return (
    <div className="space-y-2">
      <select
        required={required && !custom}
        value={custom ? "__other" : value || ""}
        onChange={(e) => {
          const v = e.target.value;
          setCustom(v === "__other");
          onChange(v === "__other" ? "" : v);
        }}
        className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
      >
        <option value="">Select…</option>
        {options.map((room) => (
          <option key={room} value={room}>
            {room}
          </option>
        ))}
        <option value="__other">Other…</option>
      </select>
      {custom && (
        <input
          required={required}
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Room name"
          className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
        />
      )}
    </div>
  );
}
