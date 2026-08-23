import { Search, Menu, CircleUserRound, Globe } from "lucide-react";
import Image from "next/image";

export default function Header() {
  return (
    <header className="border-b border-line sticky top-0 bg-white z-40">
      <div className="container-page flex items-center justify-between h-20">
        <a href="#" className="flex items-center" aria-label="Airbnb home">
          <Image
            src="/airbnb-logo.svg"
            alt="Airbnb"
            width={128}
            height={40}
            priority
            className="h-8 w-auto"
          />
        </a>

        <div className="hidden md:flex items-center border border-line rounded-full shadow-soft h-14 px-2 divide-x divide-line">
          <button className="px-4 h-full font-medium text-sm">
            Anywhere
          </button>
          <button className="px-4 h-full font-medium text-sm">
            Anytime
          </button>
          <button className="px-4 h-full text-sm text-subtle flex items-center gap-2">
            Add guests
          </button>
          <div className="pl-2 flex items-center">
            <span className="bg-brand text-white rounded-full h-8 w-8 flex items-center justify-center">
              <Search size={16} />
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="#"
            className="hidden lg:inline text-sm font-medium rounded-full px-4 py-3 hover:bg-gray-100"
          >
            Become a host
          </a>
          <button className="p-3 rounded-full hover:bg-gray-100" aria-label="Language">
            <Globe size={18} />
          </button>
          <button className="flex items-center gap-3 border border-line rounded-full pl-3 pr-2 py-2 hover:shadow-soft">
            <Menu size={16} />
            <CircleUserRound size={26} className="text-subtle" />
          </button>
        </div>
      </div>
    </header>
  );
}
