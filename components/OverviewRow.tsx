import { Award, Bath, BedDouble, Users } from "lucide-react";
import { listing } from "@/data/listing";

const facts = [
  { label: "Guests", value: listing.guests, icon: Users },
  { label: "Bedroom", value: listing.bedrooms, icon: BedDouble },
  { label: "Bed", value: listing.beds, icon: BedDouble },
  { label: "Bath", value: listing.bathrooms, icon: Bath }
];

export default function OverviewRow() {
  return (
    <div className="border-b border-line pb-6">
      <div className="flex items-start justify-between gap-6">
        <div>
          <h2 className="text-xl font-semibold">{listing.propertyType}</h2>
          <p className="mt-2 max-w-2xl text-subtle">
            {listing.overviewText}
          </p>
        </div>
        <div className="shrink-0 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand/10 font-semibold text-brand">
            {listing.host.initials}
          </div>
          <p className="mt-2 text-xs font-medium text-subtle">Host</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {facts.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-lg border border-line p-3">
            <Icon size={18} className="text-brand" />
            <p className="mt-2 font-semibold">{value}</p>
            <p className="text-sm text-subtle">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-3 rounded-lg bg-gray-50 p-4 text-sm">
        <Award size={20} className="text-brand" />
        <p>
          Hosted by <span className="font-semibold">{listing.host.name}</span> ·{" "}
          {listing.host.reviews.toLocaleString("en-IN")} reviews ·{" "}
          {listing.host.responseTime}
        </p>
      </div>
    </div>
  );
}
