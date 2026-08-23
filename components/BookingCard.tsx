"use client";

import { useMemo, useState } from "react";
import {
  CalendarCheck,
  Check,
  ChevronDown,
  CreditCard,
  Flag,
  Minus,
  Plus,
  ShieldCheck,
  Smartphone,
  Star,
  Tag,
  Users,
  WalletCards,
  X
} from "lucide-react";
import { listing } from "@/data/listing";

const today = new Date(2026, 7, 23);

function formatINR(value: number) {
  return `₹${Math.round(value).toLocaleString("en-IN")}`;
}

function formatShortDate(date: Date) {
  return date.toLocaleDateString("en-US", {
    month: "numeric",
    day: "numeric",
    year: "numeric"
  });
}

function parseLocalDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function nightsBetween(start: Date, end: Date | null) {
  if (!end) return listing.nights;
  const diff = end.getTime() - start.getTime();
  return Math.max(1, Math.round(diff / 86_400_000));
}

function MonthPicker({
  year,
  month,
  start,
  end,
  selectingDate,
  onSelect
}: {
  year: number;
  month: number;
  start: Date;
  end: Date | null;
  selectingDate: "checkin" | "checkout";
  onSelect: (date: Date) => void;
}) {
  const monthName = new Date(year, month, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric"
  });
  const startDay = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = Array(startDay).fill(null);
  for (let d = 1; d <= days; d++) cells.push(d);

  return (
    <div className="min-w-0 flex-1">
      <p className="mb-3 text-center text-sm font-semibold">{monthName}</p>
      <div className="grid grid-cols-7 gap-y-1 text-center text-xs">
        {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
          <span key={`${day}-${index}`} className="pb-2 font-medium text-subtle">
            {day}
          </span>
        ))}
        {cells.map((day, index) => {
          if (!day) return <span key={index} />;
          const date = new Date(year, month, day);
          const isDisabled = date < today;
          const isStart = date.toDateString() === start.toDateString();
          const isEnd = end && date.toDateString() === end.toDateString();
          const isInRange = end && date > start && date < end;
          const isActivePendingStart =
            selectingDate === "checkout" && !end && isStart;

          return (
            <button
              key={date.toISOString()}
              disabled={isDisabled}
              onClick={() => onSelect(date)}
              className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full transition ${
                isStart || isEnd
                  ? "bg-ink text-white"
                  : isInRange
                  ? "bg-gray-100"
                  : "hover:bg-gray-100"
              } ${
                isActivePendingStart ? "ring-2 ring-ink ring-offset-2" : ""
              } ${isDisabled ? "cursor-not-allowed text-gray-300 line-through" : ""}`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function BookingCard() {
  const [selectedPlan, setSelectedPlan] = useState(1);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isDateOpen, setIsDateOpen] = useState(false);
  const [isGuestsOpen, setIsGuestsOpen] = useState(false);
  const [selectingDate, setSelectingDate] = useState<"checkin" | "checkout">(
    "checkin"
  );
  const initialCheckIn = parseLocalDate(listing.checkIn);
  const initialCheckOut = parseLocalDate(listing.checkOut);
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState<Date | null>(initialCheckOut);
  const [guests, setGuests] = useState({
    adults: listing.guestsSelected,
    children: 0,
    infants: 0,
    pets: 0
  });

  const selectedNights = nightsBetween(checkIn, checkOut);
  const nightlyRate = Math.round(listing.pricePerStay / listing.nights);
  const stayPrice = nightlyRate * selectedNights;
  const feesTotal =
    listing.fees.cleaning +
    listing.fees.service +
    listing.fees.taxes -
    listing.fees.discount;
  const total = stayPrice + feesTotal;
  const dueToday = Math.round(
    (total * listing.paymentPlans[selectedPlan].dueTodayPct) / 100
  );
  const totalGuests = guests.adults + guests.children;
  const guestLabel = totalGuests === 1 ? "guest" : "guests";

  const displayDateRange = useMemo(() => {
    if (!checkOut) return `${formatShortDate(checkIn)} - Select checkout`;
    return `${formatShortDate(checkIn)} - ${formatShortDate(checkOut)}`;
  }, [checkIn, checkOut]);

  const selectDate = (date: Date) => {
    if (selectingDate === "checkin") {
      setCheckIn(date);
      setCheckOut(null);
      setSelectingDate("checkout");
      return;
    }

    if (date <= checkIn) {
      setCheckIn(date);
      setCheckOut(null);
      setSelectingDate("checkout");
      return;
    }

    setCheckOut(date);
    setSelectingDate("checkin");
    setIsDateOpen(false);
  };

  const clearDates = () => {
    setCheckIn(initialCheckIn);
    setCheckOut(initialCheckOut);
    setSelectingDate("checkin");
  };

  const stepGuest = (
    key: keyof typeof guests,
    direction: 1 | -1,
    min = 0
  ) => {
    setGuests((current) => {
      const nextValue = Math.max(min, current[key] + direction);
      const next = { ...current, [key]: nextValue };
      const nextGuestCount = next.adults + next.children;

      if ((key === "adults" || key === "children") && nextGuestCount > listing.maxGuests) {
        return current;
      }

      return next;
    });
  };

  const ReservationPanel = (
    <>
      <div className="flex items-center gap-3 border border-line rounded-xl px-4 py-3 mb-4 shadow-soft">
        <Tag size={22} className="text-brand" />
        <div className="flex-1 text-sm">
          <p className="font-medium">Get 10% off your next stay.</p>
          <p className="link-underline text-xs">Terms apply</p>
        </div>
        <button className="font-medium underline text-sm">Claim</button>
      </div>

      <div className="border border-line rounded-2xl shadow-card p-6">
        <div className="mb-4 flex items-end justify-between gap-4">
          <p className="text-xl">
            <span className="font-semibold">{formatINR(stayPrice)}</span> for{" "}
            {selectedNights} nights
          </p>
          <p className="flex items-center gap-1 text-sm">
            <Star size={13} fill="currentColor" />
            {listing.rating} · {listing.reviewCount}
          </p>
        </div>

        <div className="relative mb-4">
          <div className="border border-line rounded-xl overflow-hidden">
            <div className="grid grid-cols-2 divide-x divide-line border-b border-line">
              <button
                className="p-3 text-left"
                onClick={() => {
                  setIsDateOpen(true);
                  setSelectingDate("checkin");
                  setIsGuestsOpen(false);
                }}
              >
                <p className="text-[10px] font-semibold tracking-wide">CHECK-IN</p>
                <p className="text-sm">{formatShortDate(checkIn)}</p>
              </button>
              <button
                className="p-3 text-left"
                onClick={() => {
                  setIsDateOpen(true);
                  setSelectingDate("checkout");
                  setIsGuestsOpen(false);
                }}
              >
                <p className="text-[10px] font-semibold tracking-wide">CHECKOUT</p>
                <p className="text-sm">
                  {checkOut ? formatShortDate(checkOut) : "Add date"}
                </p>
              </button>
            </div>
            <button
              className="w-full flex items-center justify-between p-3 text-left"
              onClick={() => {
                setIsGuestsOpen((value) => !value);
                setIsDateOpen(false);
              }}
            >
              <div>
                <p className="text-[10px] font-semibold tracking-wide">GUESTS</p>
                <p className="text-sm">
                  {totalGuests} {guestLabel}
                </p>
              </div>
              <ChevronDown size={16} />
            </button>
          </div>

          {isDateOpen && (
            <div className="absolute right-0 top-[74px] z-20 w-[min(680px,calc(100vw-48px))] rounded-2xl border border-line bg-white p-5 shadow-card">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold">{selectedNights} nights</p>
                  <p className="text-sm text-subtle">{displayDateRange}</p>
                  <p className="mt-1 text-xs font-medium text-brand">
                    {selectingDate === "checkin"
                      ? "Select check-in date"
                      : "Select checkout date"}
                  </p>
                </div>
                <button className="text-sm font-medium underline" onClick={clearDates}>
                  Clear dates
                </button>
              </div>
              <div className="grid gap-8 md:grid-cols-2">
                <MonthPicker
                  year={initialCheckIn.getFullYear()}
                  month={initialCheckIn.getMonth()}
                  start={checkIn}
                  end={checkOut}
                  selectingDate={selectingDate}
                  onSelect={selectDate}
                />
                <MonthPicker
                  year={new Date(
                    initialCheckIn.getFullYear(),
                    initialCheckIn.getMonth() + 1,
                    1
                  ).getFullYear()}
                  month={new Date(
                    initialCheckIn.getFullYear(),
                    initialCheckIn.getMonth() + 1,
                    1
                  ).getMonth()}
                  start={checkIn}
                  end={checkOut}
                  selectingDate={selectingDate}
                  onSelect={selectDate}
                />
              </div>
            </div>
          )}

          {isGuestsOpen && (
            <div className="absolute right-0 top-full z-20 mt-2 w-full rounded-2xl border border-line bg-white p-5 shadow-card">
              {[
                ["adults", "Adults", "Ages 13 or above", 1],
                ["children", "Children", "Ages 2-12", 0],
                ["infants", "Infants", "Under 2", 0],
                ["pets", "Pets", "Service animals welcome", 0]
              ].map(([key, label, helper, min]) => {
                const guestKey = key as keyof typeof guests;
                const disabledPlus =
                  (guestKey === "adults" || guestKey === "children") &&
                  totalGuests >= listing.maxGuests;

                return (
                  <div
                    key={key}
                    className="flex items-center justify-between border-b border-line py-4 last:border-b-0"
                  >
                    <div>
                      <p className="font-medium">{label}</p>
                      <p className="text-sm text-subtle">{helper}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <button
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-line disabled:opacity-30"
                        disabled={guests[guestKey] <= Number(min)}
                        onClick={() => stepGuest(guestKey, -1, Number(min))}
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-5 text-center">{guests[guestKey]}</span>
                      <button
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-line disabled:opacity-30"
                        disabled={disabledPlus}
                        onClick={() => stepGuest(guestKey, 1, Number(min))}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="mb-4 rounded-xl border border-line bg-gray-50 p-3">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-subtle">
            Payment menu
          </p>
          <div className="space-y-2">
            {listing.paymentPlans.map((plan, index) => (
              <button
                key={plan.title}
                className={`w-full rounded-lg border p-3 text-left transition ${
                  selectedPlan === index
                    ? "border-ink bg-white shadow-soft"
                    : "border-transparent hover:bg-white"
                }`}
                onClick={() => setSelectedPlan(index)}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="font-medium">{plan.title}</span>
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                      selectedPlan === index
                        ? "border-ink bg-ink text-white"
                        : "border-subtle"
                    }`}
                  >
                    {selectedPlan === index && <Check size={12} />}
                  </span>
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-subtle">
                  {plan.description}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-gray-50 text-center text-sm rounded-lg py-3 mb-4">
          Free cancellation before{" "}
          <span className="font-medium">{listing.freeCancellationDate}</span>
        </div>

        <button
          className="w-full rounded-full bg-cta py-4 font-medium text-white transition hover:bg-cta-dark"
          onClick={() => setIsPaymentOpen(true)}
        >
          Reserve
        </button>

        <p className="text-center text-sm text-subtle mt-3">
          You won&apos;t be charged yet
        </p>

        <div className="mt-5 space-y-3 border-t border-line pt-5 text-sm">
          <div className="flex justify-between">
            <span className="underline">
              {formatINR(nightlyRate)} x {selectedNights} nights
            </span>
            <span>{formatINR(stayPrice)}</span>
          </div>
          <div className="flex justify-between">
            <span>Cleaning fee</span>
            <span>{formatINR(listing.fees.cleaning)}</span>
          </div>
          <div className="flex justify-between">
            <span>Service fee</span>
            <span>{formatINR(listing.fees.service)}</span>
          </div>
          <div className="flex justify-between text-emerald-700">
            <span>Placement project discount</span>
            <span>-{formatINR(listing.fees.discount)}</span>
          </div>
          <div className="flex justify-between border-t border-line pt-3 font-semibold">
            <span>Total before taxes</span>
            <span>{formatINR(total - listing.fees.taxes)}</span>
          </div>
        </div>
      </div>

      <button className="flex items-center gap-2 text-sm font-medium underline mt-4">
        <Flag size={14} />
        Report this listing
      </button>
    </>
  );

  return (
    <div id="booking" className="scroll-mt-32 lg:sticky lg:top-36 lg:self-start">
      <div className="hidden lg:block">{ReservationPanel}</div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white px-5 py-3 shadow-card lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-semibold">{formatINR(stayPrice)}</p>
            <p className="text-xs text-subtle">
              {selectedNights} nights · {listing.rating} ★
            </p>
          </div>
          <button
            className="rounded-full bg-cta px-7 py-3 font-medium text-white hover:bg-cta-dark"
            onClick={() => setIsPaymentOpen(true)}
          >
            Reserve
          </button>
        </div>
      </div>

      {isPaymentOpen && (
        <div className="fixed inset-0 z-50">
          <button
            className="absolute inset-0 bg-ink/45"
            onClick={() => setIsPaymentOpen(false)}
            aria-label="Close payment menu"
          />
          <aside className="absolute right-0 top-0 flex h-full w-full max-w-md animate-slide-in flex-col bg-white shadow-card">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-subtle">
                  Secure checkout
                </p>
                <h3 className="text-xl font-semibold">Complete reservation</h3>
              </div>
              <button
                className="rounded-full p-2 hover:bg-gray-100"
                onClick={() => setIsPaymentOpen(false)}
                aria-label="Close payment menu"
              >
                <X size={22} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg border border-line p-3">
                  <CalendarCheck size={18} className="mb-2 text-brand" />
                  <p className="font-medium">{formatShortDate(checkIn)}</p>
                  <p className="text-subtle">Check-in</p>
                </div>
                <div className="rounded-lg border border-line p-3">
                  <Users size={18} className="mb-2 text-brand" />
                  <p className="font-medium">
                    {totalGuests} {guestLabel}
                  </p>
                  <p className="text-subtle">Guests</p>
                </div>
              </div>

              <section className="mt-6">
                <h4 className="font-semibold">Choose how to pay</h4>
                <div className="mt-3 space-y-3">
                  {listing.paymentPlans.map((plan, index) => (
                    <button
                      key={plan.title}
                      className={`w-full rounded-xl border p-4 text-left transition ${
                        selectedPlan === index
                          ? "border-ink bg-gray-50"
                          : "border-line hover:border-ink"
                      }`}
                      onClick={() => setSelectedPlan(index)}
                    >
                      <span className="flex items-center justify-between">
                        <span className="font-medium">{plan.title}</span>
                        <span className="text-sm text-subtle">
                          {plan.dueTodayPct}% today
                        </span>
                      </span>
                      <span className="mt-1 block text-sm text-subtle">
                        {plan.description}
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              <section className="mt-6">
                <h4 className="font-semibold">Payment method</h4>
                <div className="mt-3 grid gap-3">
                  {[
                    { label: "Card", icon: CreditCard },
                    { label: "UPI", icon: Smartphone },
                    { label: "Wallet", icon: WalletCards }
                  ].map(({ label, icon: Icon }) => (
                    <button
                      key={label}
                      className="flex items-center justify-between rounded-lg border border-line p-4 text-left transition hover:border-ink"
                    >
                      <span className="flex items-center gap-3 font-medium">
                        <Icon size={20} />
                        {label}
                      </span>
                      <ChevronDown size={16} />
                    </button>
                  ))}
                </div>
              </section>

              <section className="mt-6 rounded-xl bg-gray-50 p-4 text-sm">
                <h4 className="mb-3 font-semibold">Price details</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Stay</span>
                    <span>{formatINR(stayPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Fees and taxes</span>
                    <span>{formatINR(feesTotal)}</span>
                  </div>
                  <div className="flex justify-between border-t border-line pt-3 font-semibold">
                    <span>Total</span>
                    <span>{formatINR(total)}</span>
                  </div>
                  <div className="flex justify-between text-brand">
                    <span>Due today</span>
                    <span>{formatINR(dueToday)}</span>
                  </div>
                </div>
              </section>
            </div>

            <div className="border-t border-line p-5">
              <div className="mb-4 flex items-center gap-2 text-sm text-subtle">
                <ShieldCheck size={18} className="text-emerald-700" />
                Protected demo checkout for your portfolio project.
              </div>
              <button className="w-full rounded-full bg-cta py-4 font-medium text-white transition hover:bg-cta-dark">
                Confirm and pay {formatINR(dueToday)}
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
