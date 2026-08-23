"use client";

import Image from "next/image";
import { ArrowLeft, Heart, LayoutGrid, Share, X } from "lucide-react";
import { useEffect, useState } from "react";
import { listing } from "@/data/listing";

export default function PhotoGrid() {
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [main, ...rest] = listing.photos.slice(0, 5);

  useEffect(() => {
    document.body.style.overflow = isTourOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isTourOpen]);

  return (
    <div id="photos" className="container-page">
      <div className="relative grid h-[360px] grid-cols-1 gap-2 overflow-hidden rounded-2xl md:h-[440px] md:grid-cols-4 md:grid-rows-2">
        <button
          className="group relative row-span-2 overflow-hidden bg-gray-100 text-left md:col-span-2"
          onClick={() => setIsTourOpen(true)}
          aria-label="Open photo tour"
        >
          <Image
            src={main}
            alt="Designer lounge"
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            priority
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.2em]">
              Featured stay
            </p>
            <p className="mt-1 max-w-sm text-2xl font-semibold leading-tight">
              Jacuzzi apartment minutes from Candolim Beach
            </p>
          </div>
          <span className="absolute right-4 top-4 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white md:hidden">
            1 / {listing.photos.length}
          </span>
        </button>

        {rest.map((src, i) => (
          <button
            key={src}
            className="group relative hidden overflow-hidden bg-gray-100 text-left md:block"
            onClick={() => setIsTourOpen(true)}
            aria-label={`Open ${listing.photoCaptions[i + 1]} photo`}
          >
            <Image
              src={src}
              alt={listing.photoCaptions[i + 1]}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium shadow-soft">
              {listing.photoCaptions[i + 1]}
            </span>
          </button>
        ))}

        <button
          className="absolute bottom-4 right-4 flex items-center gap-2 rounded-lg border border-ink/10 bg-white px-4 py-2 text-sm font-medium shadow-md transition hover:bg-gray-50"
          onClick={() => setIsTourOpen(true)}
        >
          <LayoutGrid size={16} />
          Show all photos
        </button>
      </div>

      <div className="mt-4 flex gap-3 overflow-x-auto pb-2 md:hidden">
        {listing.photos.map((src, index) => (
          <button
            key={src}
            className="relative h-24 w-36 shrink-0 overflow-hidden rounded-xl bg-gray-100"
            onClick={() => setIsTourOpen(true)}
            aria-label={`Open ${listing.photoCaptions[index]} photo`}
          >
            <Image
              src={src}
              alt={listing.photoCaptions[index]}
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {isTourOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-white">
          <div className="sticky top-0 z-10 bg-white">
            <div className="flex h-20 items-center justify-between px-8">
              <button
                className="rounded-full p-2 hover:bg-gray-100"
                onClick={() => setIsTourOpen(false)}
                aria-label="Close photo tour"
              >
                <ArrowLeft size={22} />
              </button>
              <h2 className="font-semibold">Photo tour</h2>
              <div className="flex items-center gap-2">
                <button className="rounded-full p-2 hover:bg-gray-100" aria-label="Share">
                  <Share size={18} />
                </button>
                <button className="rounded-full p-2 hover:bg-gray-100" aria-label="Save">
                  <Heart size={18} />
                </button>
                <button
                  className="rounded-full p-2 hover:bg-gray-100 md:hidden"
                  onClick={() => setIsTourOpen(false)}
                  aria-label="Close photo tour"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-[1190px] px-6 pb-16">
            <div className="grid grid-cols-2 gap-x-5 gap-y-7 pb-20 pt-4 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-8">
              {listing.photoTour.map((category, index) => (
                <a
                  key={category.title}
                  href={`#photo-tour-${index}`}
                  className="group"
                >
                  <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-100">
                    <Image
                      src={category.images[0]}
                      alt={category.title}
                      fill
                      className="object-cover transition group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 text-base leading-tight text-subtle">
                    {category.title}
                  </p>
                </a>
              ))}
            </div>

            {listing.photoTour.map((category, index) => (
              <section
                key={category.title}
                id={`photo-tour-${index}`}
                className="grid scroll-mt-28 gap-8 py-10 lg:grid-cols-[430px_minmax(0,560px)] lg:justify-between"
              >
                <div className="lg:pt-8">
                  <h3 className="text-4xl font-semibold tracking-tight">
                    {category.title}
                  </h3>
                  <p className="mt-4 text-xl leading-8 text-subtle">
                    {category.summary}
                  </p>
                </div>

                <div className="grid gap-4">
                  {category.images[0] && (
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100 md:aspect-[4/3]">
                      <Image
                        src={category.images[0]}
                        alt={category.title}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1024px) 560px, 100vw"
                      />
                    </div>
                  )}

                  {category.images.length > 1 && (
                    <div className="grid grid-cols-2 gap-4">
                      {category.images.slice(1, 3).map((src) => (
                        <div
                          key={src}
                          className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100"
                        >
                          <Image
                            src={src}
                            alt={category.title}
                            fill
                            className="object-cover"
                            sizes="(min-width: 1024px) 272px, 50vw"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
