"use client";

import { useState } from "react";

export default function LeadTags() {
  const [tags, setTags] =
    useState([
      "Hot",
      "EMS",
    ]);

  const [tag, setTag] =
    useState("");

  const addTag = () => {
    if (!tag.trim()) return;

    setTags([
      ...tags,
      tag,
    ]);

    setTag("");
  };

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold">
        Tags
      </h3>

      <div className="flex flex-wrap gap-2">
        {tags.map((item) => (
          <span
            key={item}
            className="
            rounded-full
            bg-purple-100
            px-3
            py-1
            text-sm
            text-purple-700
            "
          >
            {item}
          </span>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <input
          value={tag}
          onChange={(e) =>
            setTag(
              e.target.value
            )
          }
          className="
          flex-1
          rounded-xl
          border
          p-3
          "
          placeholder="Add tag..."
        />

        <button
          onClick={addTag}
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
    </div>
  );
}