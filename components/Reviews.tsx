"use client";

import { useState } from "react";
import {
  Star,
  Sparkles,
  CheckCircle,
  Search,
  MessageCircle,
  Map,
  Tag,
  Bed,
  Bath,
  Gift,
  Cake,
  X
} from "lucide-react";
import { listing } from "@/data/listing";

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  sparkles: Sparkles,
  "check-circle": CheckCircle,
  search: Search,
  "message-circle": MessageCircle,
  map: Map,
  tag: Tag
};

const TAG_ICONS: Record<string, React.ElementType> = {
  bed: Bed,
  "check-circle": CheckCircle,
  bath: Bath,
  gift: Gift,
  sparkles: Sparkles,
  cake: Cake,
  map: Map,
  tag: Tag
};

export default function Reviews() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [isModalOpen, setIsModalOpen] = useState(false);

  const visibleReviews = listing.reviews;

  return (
    <div id="reviews" className="py-8 border-b border-line">
      <div className="flex items-center gap-2 mb-2">
        <Star size={22} fill="currentColor" />
        <span className="text-2xl font-semibold">
          {listing.rating} · {listing.reviewCount} reviews
        </span>
      </div>

      {/* Overall rating hero */}
      <div className="text-center py-10">
        <div className="flex items-center justify-center gap-4 text-7xl font-semibold">
          <span>🍃</span>
          {listing.rating}
          <span className="scale-x-[-1]">🍃</span>
        </div>
        <p className="text-2xl font-semibold mt-4">Guest favourite</p>
        <p className="text-subtle mt-2 max-w-md mx-auto">
          This home is a guest favourite based on ratings, reviews and
          reliability
        </p>
        <p className="link-underline font-medium mt-3 cursor-pointer">
          How reviews work
        </p>
      </div>

      {/* Bars + category scores */}
      <div className="grid gap-0 mb-8 md:grid-cols-[1.35fr_repeat(6,1fr)]">
        <div className="pr-8">
          <p className="font-medium mb-2">Overall rating</p>
          <div className="space-y-1">
            {listing.ratingBreakdown.overall.map((r) => (
              <div key={r.stars} className="flex items-center gap-2 text-xs">
                <span>{r.stars}</span>
                <div className="rating-bar-track flex-1">
                  <div
                    className="rating-bar-fill"
                    style={{ width: `${r.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        {listing.ratingBreakdown.categories.map((c) => {
          const Icon = CATEGORY_ICONS[c.icon];
          return (
            <div key={c.label} className="py-4 md:border-l md:border-line md:px-8 md:py-1">
              <p className="font-medium mb-1">{c.label}</p>
              <p className="text-2xl font-semibold">{c.score.toFixed(1)}</p>
              <Icon size={30} strokeWidth={1.75} className="mt-3" />
            </div>
          );
        })}
      </div>

      {/* Tag chips */}
      <div className="flex gap-3 overflow-x-auto pb-4 mb-6">
        {listing.reviewTags.map((t) => {
          const Icon = TAG_ICONS[t.icon];
          return (
            <button
              key={t.label}
              className="flex items-center gap-2 border border-line rounded-full px-4 py-2 text-sm whitespace-nowrap hover:border-ink"
            >
              <Icon size={16} />
              {t.label}
              <span className="text-subtle">{t.count}</span>
            </button>
          );
        })}
      </div>

      {/* Review cards */}
      <div className="grid md:grid-cols-2 gap-x-10 gap-y-8">
        {visibleReviews.map((r) => (
          <div key={r.name}>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center font-medium">
                {r.name[0]}
              </div>
              <div>
                <p className="font-medium">{r.name}</p>
                <p className="text-xs text-subtle">{r.tenure}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-xs text-subtle mb-2">
              {Array.from({ length: r.stars }).map((_, i) => (
                <Star key={i} size={10} fill="currentColor" />
              ))}
              <span>· {r.when}</span>
            </div>
            <p
              className={
                r.truncated && !expanded[r.name] ? "line-clamp-3" : ""
              }
            >
              {r.text}
            </p>
            {r.truncated && (
              <button
                onClick={() =>
                  setExpanded((e) => ({ ...e, [r.name]: !e[r.name] }))
                }
                className="font-medium underline mt-1"
              >
                {expanded[r.name] ? "Show less" : "Show more"}
              </button>
            )}
          </div>
        ))}
      </div>

      <button
        onClick={() => setIsModalOpen(true)}
        className="mt-8 border border-ink rounded-lg px-5 py-3 font-medium hover:bg-gray-50"
      >
        Show all {listing.reviewCount} reviews
      </button>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4">
          <div className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-card">
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <h3 className="text-xl font-semibold">
                {listing.rating} · {listing.reviewCount} reviews
              </h3>
              <button
                className="rounded-full p-2 hover:bg-gray-100"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close reviews"
              >
                <X size={22} />
              </button>
            </div>
            <div className="overflow-y-auto p-6">
              <div className="grid gap-7 md:grid-cols-2">
                {listing.reviews.map((review) => (
                  <div key={`modal-${review.name}`}>
                    <div className="mb-2 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 font-medium">
                        {review.name[0]}
                      </div>
                      <div>
                        <p className="font-medium">{review.name}</p>
                        <p className="text-xs text-subtle">{review.tenure}</p>
                      </div>
                    </div>
                    <div className="mb-2 flex items-center gap-1 text-xs text-subtle">
                      {Array.from({ length: review.stars }).map((_, i) => (
                        <Star key={i} size={10} fill="currentColor" />
                      ))}
                      <span>· {review.when}</span>
                    </div>
                    <p>{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
