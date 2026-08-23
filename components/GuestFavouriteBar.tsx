import { Star, BadgeCheck } from "lucide-react";
import { listing } from "@/data/listing";

export default function GuestFavouriteBar() {
  return (
    <div className="py-6 border-b border-line">
      <div className="flex items-center gap-4 bg-white border border-line rounded-2xl px-6 py-4 shadow-soft">
        <div className="text-3xl">🌿</div>
        <div className="flex-1">
          <p className="font-semibold">Guest favourite</p>
          <p className="text-sm text-subtle">
            One of the most loved homes on Airbnb, according to guests
          </p>
        </div>
        <div className="text-center px-4">
          <p className="font-semibold flex items-center gap-1 justify-center">
            <Star size={14} fill="currentColor" />
            {listing.rating}
          </p>
        </div>
        <div className="text-center px-4 border-l border-line">
          <p className="font-semibold">{listing.reviewCount}</p>
          <p className="text-sm text-subtle">Reviews</p>
        </div>
      </div>

      <div className="flex items-center gap-4 mt-6">
        <div className="h-12 w-12 rounded-full bg-emerald-800 text-white flex items-center justify-center font-semibold">
          {listing.host.initials}
        </div>
        <div>
          <p className="font-semibold">Hosted by {listing.host.name}</p>
          <p className="text-sm text-subtle flex items-center gap-1">
            <BadgeCheck size={14} />
            {listing.host.hostingLabel}
          </p>
        </div>
      </div>
    </div>
  );
}
