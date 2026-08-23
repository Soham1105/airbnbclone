"use client";

import { useState } from "react";
import { Search as SearchIcon, Plus, Minus, Home } from "lucide-react";
import { listing } from "@/data/listing";

export default function LocationSection() {
  const [expanded, setExpanded] = useState(false);
  const expandedText =
    "Candolim is a popular North Goa base with beach access, cafes, restaurants, nightlife, and convenient routes toward Calangute, Baga, Sinquerim, and Fort Aguada.";

  return (
    <div id="location" className="py-8 border-b border-line">
      <h3 className="text-xl font-semibold mb-4">Where you&apos;ll be</h3>
      <p className="mb-1">{listing.location.area}</p>
      <p className="mb-4 text-sm text-subtle">
        Exact location will be provided after booking.
      </p>

      <div className="relative h-80 rounded-2xl overflow-hidden bg-[#E8ECEA]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(135deg, #cfe3f5 0%, #cfe3f5 45%, #e6efe6 45%, #e6efe6 100%)"
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(0deg, transparent 24%, rgba(0,0,0,.04) 25%, rgba(0,0,0,.04) 26%, transparent 27%, transparent 74%, rgba(0,0,0,.04) 75%, rgba(0,0,0,.04) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0,0,0,.04) 25%, rgba(0,0,0,.04) 26%, transparent 27%, transparent 74%, rgba(0,0,0,.04) 75%, rgba(0,0,0,.04) 76%, transparent 77%, transparent)",
            backgroundSize: "60px 60px"
          }}
        />
        <div className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black text-white shadow-lg">
          <Home size={22} />
        </div>
        <button className="absolute left-4 top-4 rounded-full bg-white p-2 shadow-md">
          <SearchIcon size={18} />
        </button>
        <div className="absolute bottom-4 right-4 flex flex-col overflow-hidden rounded-lg bg-white shadow-md">
          <button className="border-b border-line p-2">
            <Plus size={16} />
          </button>
          <button className="p-2">
            <Minus size={16} />
          </button>
        </div>
      </div>

      <h4 className="text-lg font-semibold mt-8 mb-2">
        Neighbourhood highlights
      </h4>
      <p className={expanded ? "" : "line-clamp-3"}>
        {listing.location.blurb} {expanded && expandedText}
      </p>
      <button
        className="mt-2 font-medium underline"
        onClick={() => setExpanded((value) => !value)}
      >
        {expanded ? "Show less" : "Show more"}
      </button>
    </div>
  );
}
