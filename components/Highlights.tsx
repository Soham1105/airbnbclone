import { Bath, DoorOpen, Fan, Sparkles, Waves } from "lucide-react";
import { listing } from "@/data/listing";

const ICONS: Record<string, React.ElementType> = {
  bath: Bath,
  fan: Fan,
  waves: Waves,
  "door-open": DoorOpen,
  sparkles: Sparkles
};

export default function Highlights() {
  return (
    <div className="py-6 border-b border-line space-y-6">
      {listing.highlights.map((h) => {
        const Icon = ICONS[h.icon];
        return (
          <div key={h.title} className="flex gap-4">
            <Icon size={26} strokeWidth={1.5} className="shrink-0 mt-1" />
            <div>
              <p className="font-medium">{h.title}</p>
              <p className="text-sm text-subtle">{h.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
