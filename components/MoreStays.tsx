"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useRef, useState } from "react";
import { listing } from "@/data/listing";

export default function MoreStays() {
  const railRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(1);
  const maxPage = 2;

  const scroll = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;

    rail.scrollBy({
      left: direction * Math.min(rail.clientWidth, 720),
      behavior: "smooth"
    });
    setPage((current) => Math.min(maxPage, Math.max(1, current + direction)));
  };

  return (
    <div className="py-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-semibold">More stays nearby</h3>
        <div className="flex items-center gap-3">
          <span className="text-sm text-subtle">{page} / {maxPage}</span>
          <button
            className="p-2 border border-line rounded-full hover:bg-gray-50 disabled:opacity-40"
            onClick={() => scroll(-1)}
            disabled={page === 1}
            aria-label="Previous stays"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            className="p-2 border border-line rounded-full hover:bg-gray-50 disabled:opacity-40"
            onClick={() => scroll(1)}
            disabled={page === maxPage}
            aria-label="Next stays"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        className="flex snap-x gap-4 overflow-x-auto scroll-smooth pb-3"
      >
        {listing.moreStays.map((s) => (
          <div
            key={s.title}
            className="w-[220px] shrink-0 snap-start cursor-pointer group"
          >
            <div className="relative h-40 rounded-xl overflow-hidden mb-2 bg-gray-100">
              <Image
                src={s.image}
                alt={s.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <p className="font-medium text-sm leading-snug line-clamp-2">
              {s.title}
            </p>
            <div className="flex items-center justify-between mt-1 text-sm">
              <span>₹{s.price.toLocaleString("en-IN")}</span>
              <span className="flex items-center gap-1">
                <Star size={12} fill="currentColor" />
                {s.rating}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
