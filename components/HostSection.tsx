import { BadgeCheck, MapPin, GraduationCap, ShieldCheck } from "lucide-react";
import { listing } from "@/data/listing";

export default function HostSection() {
  return (
    <div className="py-8 border-b border-line">
      <h3 className="text-2xl font-semibold mb-6">Meet your host</h3>

      <div className="grid md:grid-cols-[minmax(0,340px)_1fr] gap-10">
        <div className="border border-line rounded-2xl p-8 text-center relative">
          <div className="relative inline-block">
            <div className="h-24 w-24 rounded-full bg-emerald-900 text-white flex items-center justify-center text-2xl font-semibold mx-auto">
              {listing.host.initials}
            </div>
            <span className="absolute bottom-0 right-0 bg-brand text-white rounded-full h-7 w-7 flex items-center justify-center border-2 border-white">
              <BadgeCheck size={14} />
            </span>
          </div>
          <p className="text-2xl font-semibold mt-4">{listing.host.name}</p>
          <p className="text-subtle">Host</p>

          <div className="grid grid-cols-3 divide-x divide-line mt-6 pt-6 border-t border-line text-left">
            <div className="px-2 text-center">
              <p className="font-semibold text-lg">
                {listing.host.reviews.toLocaleString()}
              </p>
              <p className="text-xs text-subtle">Reviews</p>
            </div>
            <div className="px-2 text-center">
              <p className="font-semibold text-lg">{listing.host.rating}★</p>
              <p className="text-xs text-subtle">Rating</p>
            </div>
            <div className="px-2 text-center">
              <p className="font-semibold text-lg">
                {listing.host.yearsHosting}
              </p>
              <p className="text-xs text-subtle">Years hosting</p>
            </div>
          </div>

          <div className="text-left mt-6 space-y-3">
            <p className="flex items-center gap-3 text-sm">
              <MapPin size={18} strokeWidth={1.5} />
              {listing.host.bornDecade}
            </p>
            <p className="flex items-center gap-3 text-sm">
              <GraduationCap size={18} strokeWidth={1.5} />
              {listing.host.school}
            </p>
          </div>
        </div>

        <div>
          {listing.coHosts.length > 0 && (
            <>
              <p className="font-semibold text-lg mb-4">Co-Hosts</p>
              <div className="grid grid-cols-3 gap-y-4 mb-8">
                {listing.coHosts.map((name) => (
                  <div key={name} className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium">
                      {name[0]}
                    </div>
                    <span className="text-sm">{name}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          <p className="font-semibold text-lg mb-2">Host details</p>
          <p className="text-sm">Response rate: {listing.host.responseRate}</p>
          <p className="text-sm mb-4">{listing.host.responseTime}</p>

          <button className="border border-ink rounded-lg px-5 py-3 font-medium hover:bg-gray-50">
            Message host
          </button>

          <p className="flex items-start gap-3 text-sm text-subtle mt-6 max-w-md">
            <ShieldCheck size={20} strokeWidth={1.5} className="shrink-0" />
            To help protect your payment, always use Airbnb to send money and
            communicate with hosts.
          </p>
        </div>
      </div>
    </div>
  );
}
