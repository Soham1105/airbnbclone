import Header from "@/components/Header";
import TitleBar from "@/components/TitleBar";
import PhotoGrid from "@/components/PhotoGrid";
import TabsNav from "@/components/TabsNav";
import OverviewRow from "@/components/OverviewRow";
import GuestFavouriteBar from "@/components/GuestFavouriteBar";
import Highlights from "@/components/Highlights";
import Description from "@/components/Description";
import SleepSection from "@/components/SleepSection";
import Amenities from "@/components/Amenities";
import Calendar from "@/components/Calendar";
import Reviews from "@/components/Reviews";
import LocationSection from "@/components/LocationSection";
import HostSection from "@/components/HostSection";
import ThingsToKnow from "@/components/ThingsToKnow";
import MoreStays from "@/components/MoreStays";
import BookingCard from "@/components/BookingCard";

export default function Home() {
  return (
    <main id="top">
      <Header />
      <TitleBar />
      <PhotoGrid />
      <TabsNav />

      <div className="container-page grid gap-10 pt-8 lg:grid-cols-[minmax(0,1fr)_390px] xl:gap-16">
        <div className="min-w-0">
          <OverviewRow />
          <GuestFavouriteBar />
          <Highlights />
          <Description />
          <SleepSection />
          <Amenities />
          <Calendar />
        </div>

        <div className="lg:relative">
          <BookingCard />
        </div>
      </div>

      <div className="container-page">
        <Reviews />
        <LocationSection />
        <HostSection />
        <ThingsToKnow />
        <MoreStays />
      </div>

      <footer className="mt-10 border-t border-line bg-gray-50 pb-28 pt-10 lg:pb-10">
        <div className="container-page">
          <div className="mb-8">
            <p className="text-sm font-semibold text-ink">
              Explore other options in and around Candolim
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-subtle md:grid-cols-4">
              {[
                "Calangute holiday rentals",
                "Baga holiday rentals",
                "Anjuna holiday rentals",
                "Vagator holiday rentals",
                "Panaji holiday rentals",
                "Sinquerim stays",
                "North Goa holiday rentals",
                "Goa apartment rentals"
              ].map((item) => (
                <a key={item} href="#" className="hover:text-ink hover:underline">
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-8 border-t border-line pt-8 text-sm md:grid-cols-3">
            {[
              {
                title: "Support",
                links: [
                  "Help Centre",
                  "Get help with a safety issue",
                  "AirCover",
                  "Anti-discrimination",
                  "Disability support"
                ]
              },
              {
                title: "Hosting",
                links: [
                  "Airbnb your home",
                  "AirCover for Hosts",
                  "Hosting resources",
                  "Community forum",
                  "Responsible hosting"
                ]
              },
              {
                title: "Airbnb",
                links: [
                  "Newsroom",
                  "New features",
                  "Careers",
                  "Investors",
                  "Gift cards"
                ]
              }
            ].map((group) => (
              <div key={group.title}>
                <p className="font-semibold">{group.title}</p>
                <div className="mt-3 space-y-2 text-subtle">
                  {group.links.map((link) => (
                    <a key={link} href="#" className="block hover:text-ink hover:underline">
                      {link}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 text-xs text-subtle md:flex-row md:items-center md:justify-between">
            <p>
              Portfolio clone built for learning purposes, using original demo
              assets and paraphrased listing copy. Not affiliated with Airbnb, Inc.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button className="font-medium text-ink hover:underline">English (IN)</button>
              <button className="font-medium text-ink hover:underline">INR</button>
              <div className="flex items-center gap-3 font-semibold text-ink">
                <a href="#" aria-label="Facebook">f</a>
                <a href="#" aria-label="Instagram">ig</a>
                <a href="#" aria-label="Twitter">x</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
