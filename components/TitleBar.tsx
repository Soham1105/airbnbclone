import { Share, Heart } from "lucide-react";
import { listing } from "@/data/listing";

export default function TitleBar() {
  return (
    <div className="container-page pt-6 pb-4 flex items-start justify-between gap-4">
      <h1 className="text-2xl md:text-[26px] font-semibold leading-tight">
        {listing.title}
      </h1>
      <div className="flex items-center gap-2 shrink-0">
        <button className="flex items-center gap-2 text-sm font-medium underline px-3 py-2 rounded-full hover:bg-gray-100">
          <Share size={16} />
          Share
        </button>
        <button className="flex items-center gap-2 text-sm font-medium underline px-3 py-2 rounded-full hover:bg-gray-100">
          <Heart size={16} />
          Save
        </button>
      </div>
    </div>
  );
}
