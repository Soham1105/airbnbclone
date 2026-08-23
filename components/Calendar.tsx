import { ChevronLeft, ChevronRight } from "lucide-react";
import { listing } from "@/data/listing";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

function MonthGrid({
  name,
  startDay,
  days,
  selectedRange,
  disabledFrom
}: {
  name: string;
  startDay: number;
  days: number;
  selectedRange?: number[];
  disabledFrom?: number;
}) {
  const cells: (number | null)[] = Array(startDay).fill(null);
  for (let d = 1; d <= days; d++) cells.push(d);

  const [start, end] = selectedRange && selectedRange.length ? selectedRange : [null, null];

  return (
    <div className="flex-1">
      <p className="font-medium text-center mb-4">{name}</p>
      <div className="grid grid-cols-7 gap-y-2 text-center text-sm">
        {WEEKDAYS.map((w, i) => (
          <div key={i} className="text-subtle font-medium">
            {w}
          </div>
        ))}
        {cells.map((d, i) => {
          if (d === null) return <div key={i} />;
          const isEdge = d === start || d === end;
          const inRange =
            start !== null && end !== null && d > start && d < end;
          const isDisabled = disabledFrom !== undefined && d >= disabledFrom;
          return (
            <div key={i} className="py-1 flex items-center justify-center">
              <span
                className={`h-9 w-9 flex items-center justify-center rounded-full ${
                  isEdge
                    ? "bg-ink text-white font-semibold"
                    : inRange
                    ? "bg-gray-100"
                    : ""
                } ${isDisabled ? "text-gray-300 line-through" : ""}`}
              >
                {d}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Calendar() {
  return (
    <div id="calendar" className="py-6 border-b border-line">
      <h3 className="text-xl font-semibold">
        {listing.nights} nights in {listing.location.area.split(",")[0]}
      </h3>
      <p className="text-subtle mb-6">{listing.dateRangeLabel}</p>

      <div className="flex items-center gap-8">
        <button aria-label="Previous month" className="p-2 hover:bg-gray-100 rounded-full">
          <ChevronLeft size={18} />
        </button>
        <div className="flex gap-12 flex-1">
          {listing.calendar.months.map((m) => (
            <MonthGrid key={m.name} {...m} />
          ))}
        </div>
        <button aria-label="Next month" className="p-2 hover:bg-gray-100 rounded-full">
          <ChevronRight size={18} />
        </button>
      </div>

      <button className="mt-4 text-sm font-medium underline">
        Clear dates
      </button>
    </div>
  );
}
