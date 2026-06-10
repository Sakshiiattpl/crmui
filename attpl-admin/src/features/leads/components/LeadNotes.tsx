"use client";

import { useState } from "react";

export default function LeadNotes() {
  const [notes, setNotes] =
  useState([
    "Interested in EMS solution",
  ]);

  const [note, setNote] =
    useState("");

  const addNote = () => {
    if (!note.trim()) return;

    setNotes([
      note,
      ...notes,
    ]);

    setNote("");
  };

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold">
        Notes
      </h3>

      <div className="flex gap-2">
        <input
          value={note}
          onChange={(e) =>
            setNote(
              e.target.value
            )
          }
          className="
          flex-1
          rounded-xl
          border
          p-3
          "
          placeholder="Add note..."
        />

        <button
          onClick={addNote}
          className="
          rounded-xl
          bg-[#7E3285]
          px-4
          text-white
          "
        >
          Add
        </button>
      </div>

      <div className="mt-4 space-y-3">
        {notes.map(
          (item, index) => (
            <div
              key={index}
              className="
              rounded-xl
              bg-gray-50
              p-3
              "
            >
              {item}
            </div>
          )
        )}
      </div>
    </div>
  );
}