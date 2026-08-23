"use client";

import { useEffect, useState } from "react";
import {
  Bath,
  Bed,
  Briefcase,
  Camera,
  Car,
  DoorOpen,
  Fan,
  Home,
  PawPrint,
  Siren,
  Snowflake,
  Sparkles,
  Tv,
  Utensils,
  Waves,
  Wifi,
  X
} from "lucide-react";
import { listing } from "@/data/listing";

const ICONS: Record<string, React.ElementType> = {
  alarm: Siren,
  bath: Bath,
  bed: Bed,
  briefcase: Briefcase,
  camera: Camera,
  car: Car,
  "door-open": DoorOpen,
  fan: Fan,
  home: Home,
  "paw-print": PawPrint,
  snowflake: Snowflake,
  sparkles: Sparkles,
  tv: Tv,
  utensils: Utensils,
  waves: Waves,
  wifi: Wifi
};

function AmenityRow({
  name,
  icon,
  available
}: {
  name: string;
  icon: string;
  available: boolean;
}) {
  const Icon = ICONS[icon] ?? Sparkles;

  return (
    <div className={`flex items-center gap-4 ${available ? "" : "text-subtle"}`}>
      <Icon size={22} strokeWidth={1.5} />
      <span className={available ? "" : "line-through"}>{name}</span>
    </div>
  );
}

export default function Amenities() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <div id="amenities" className="py-6 border-b border-line">
      <h3 className="text-xl font-semibold mb-4">What this place offers</h3>
      <div className="grid grid-cols-1 gap-y-4 sm:grid-cols-2">
        {listing.amenities.map((a) => (
          <AmenityRow
            key={a.name}
            name={a.name}
            icon={a.icon}
            available={a.available}
          />
        ))}
      </div>
      <button
        onClick={() => setIsOpen(true)}
        className="mt-6 border border-ink rounded-lg px-5 py-3 font-medium hover:bg-gray-50"
      >
        Show all {listing.totalAmenities} amenities
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4">
          <div className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-card">
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <h3 className="text-xl font-semibold">What this place offers</h3>
              <button
                className="rounded-full p-2 hover:bg-gray-100"
                onClick={() => setIsOpen(false)}
                aria-label="Close amenities"
              >
                <X size={22} />
              </button>
            </div>

            <div className="overflow-y-auto px-6 py-2">
              {listing.amenityCategories.map((category) => (
                <section
                  key={category.title}
                  className="border-b border-line py-6 last:border-b-0"
                >
                  <h4 className="font-semibold">{category.title}</h4>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {category.items.map((item) => (
                      <AmenityRow
                        key={`${category.title}-${item.name}`}
                        name={item.name}
                        icon={item.icon}
                        available={item.available}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
