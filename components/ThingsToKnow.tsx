import { CalendarX, Search, ShieldAlert } from "lucide-react";
import { listing } from "@/data/listing";

export default function ThingsToKnow() {
  return (
    <div className="py-8 border-b border-line">
      <h3 className="text-2xl font-semibold mb-6">Things to know</h3>
      <div className="grid md:grid-cols-3 gap-10">
        <div>
          <CalendarX size={26} strokeWidth={1.5} className="mb-3" />
          <p className="font-semibold mb-2">Cancellation policy</p>
          <p className="text-sm mb-3">{listing.cancellationPolicy}</p>
          <p className="text-sm">Review this host&apos;s full policy for details.</p>
          <button className="font-medium underline mt-2">Learn more</button>
        </div>
        <div>
          <Search size={26} strokeWidth={1.5} className="mb-3" />
          <p className="font-semibold mb-2">House rules</p>
          <div className="text-sm space-y-1">
            {listing.houseRules.map((r) => (
              <p key={r}>{r}</p>
            ))}
          </div>
          <button className="font-medium underline mt-2">Learn more</button>
        </div>
        <div>
          <ShieldAlert size={26} strokeWidth={1.5} className="mb-3" />
          <p className="font-semibold mb-2">Safety &amp; property</p>
          <div className="text-sm space-y-1">
            {listing.safety.map((s) => (
              <p key={s}>{s}</p>
            ))}
          </div>
          <button className="font-medium underline mt-2">Learn more</button>
        </div>
      </div>
    </div>
  );
}
