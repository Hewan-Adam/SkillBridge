import { useState } from "react";

export default function Section({ title, children }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="mb-4 border p-3 rounded">
      <div className="flex justify-between items-center">
        <h2 className="font-bold">{title}</h2>
        <button onClick={() => setOpen(!open)}>
          {open ? "Hide" : "Show"}
        </button>
      </div>

      {open && <div className="mt-2">{children}</div>}
    </div>
  );
}