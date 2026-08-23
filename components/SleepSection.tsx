import Image from "next/image";
import { listing } from "@/data/listing";

export default function SleepSection() {
  return (
    <div className="py-6 border-b border-line">
      <h3 className="text-xl font-semibold mb-4">Where you&apos;ll sleep</h3>
      <div className="grid grid-cols-2 gap-4">
        <figure>
          <div className="relative h-64 rounded-xl overflow-hidden">
            <Image src={listing.bedroomPhoto} alt="Bedroom" fill className="object-cover" />
          </div>
          <figcaption className="mt-2 font-medium">Bedroom</figcaption>
          <p className="text-sm text-subtle">
            {listing.sleepingArrangements[0].detail}
          </p>
        </figure>
        <figure>
          <div className="relative h-64 rounded-xl overflow-hidden">
            <Image src={listing.livingRoomPhoto} alt="Living room" fill className="object-cover" />
          </div>
          <figcaption className="mt-2 font-medium">Living room</figcaption>
          <p className="text-sm text-subtle">
            {listing.sleepingArrangements[1].detail}
          </p>
        </figure>
      </div>
    </div>
  );
}
