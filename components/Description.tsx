"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { listing } from "@/data/listing";

export default function Description() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="py-6 border-b border-line">
      <div className="bg-gray-50 text-sm rounded-lg px-4 py-3 mb-4">
        Some info has been automatically translated.{" "}
        <span className="link-underline font-medium cursor-pointer">
          Show original
        </span>
      </div>

      <p className={expanded ? "" : "line-clamp-4"}>{listing.description}</p>

      {expanded && (
        <div className="mt-6 space-y-5">
          {listing.descriptionSections.map((section) => (
            <section key={section.title}>
              <h3 className="font-semibold">{section.title}</h3>
              <p className="mt-1 text-sm leading-6 text-ink">{section.body}</p>
            </section>
          ))}
        </div>
      )}

      <button
        onClick={() => setExpanded((v) => !v)}
        className="flex items-center gap-1 font-medium underline mt-3"
      >
        {expanded ? "Show less" : "Show more"}
        <ChevronRight size={16} className={expanded ? "-rotate-90" : ""} />
      </button>
    </div>
  );
}
