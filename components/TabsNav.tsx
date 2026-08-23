"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { listing } from "@/data/listing";

const TABS = [
  { label: "Photos", href: "#photos" },
  { label: "Amenities", href: "#amenities" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" }
];

export default function TabsNav() {
  const [active, setActive] = useState("Photos");

  return (
    <div className="sticky top-20 bg-white z-30 border-b border-line">
      <div className="container-page flex items-center justify-between h-16">
        <nav className="flex items-center gap-8">
          {TABS.map((t) => (
            <a
              key={t.label}
              href={t.href}
              onClick={() => setActive(t.label)}
              className={`text-sm pb-1 border-b-2 ${
                active === t.label
                  ? "border-ink font-semibold"
                  : "border-transparent text-subtle hover:text-ink"
              }`}
            >
              {t.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-6">
          <div className="text-sm">
            <span className="font-semibold">
              ₹{listing.pricePerStay.toLocaleString("en-IN")}
            </span>{" "}
            for {listing.nights} nights
            <span className="mx-2">·</span>
            <span className="inline-flex items-center gap-1">
              <Star size={12} fill="currentColor" />
              {listing.rating} · {listing.reviewCount} reviews
            </span>
          </div>
          <a
            href="#booking"
            className="bg-cta hover:bg-cta-dark text-white font-medium rounded-full px-6 py-3"
          >
            Reserve
          </a>
        </div>
      </div>
    </div>
  );
}
