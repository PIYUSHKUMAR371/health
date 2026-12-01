

"use client";

import { useState } from "react";
import type { HealthTimelineEvent } from "../types";
import TimelineEvent from "./TimelineEvent";
import TimelineFilters, {
  type TimelineFilterCategory,
} from "./TimelineFilters";

interface HealthTimelineProps {
  events?: HealthTimelineEvent[];
}

function getSortTime(event: HealthTimelineEvent) {
  if (!event.eventDate || event.datePrecision === "unknown") {
    return Number.NEGATIVE_INFINITY;
  }

  // Parse date-only values in local time to avoid timezone date shifts.
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(event.eventDate);
  const time = dateOnly
    ? new Date(`${event.eventDate}T00:00:00`).getTime()
    : new Date(event.eventDate).getTime();

  return Number.isNaN(time) ? Number.NEGATIVE_INFINITY : time;
}

export default function HealthTimeline({
  events = [],
}: HealthTimelineProps) {
  const [category, setCategory] =
    useState<TimelineFilterCategory>("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const filteredEvents = events.filter((event) => {
    if (category !== "all" && event.category !== category) {
      return false;
    }

    if (fromDate || toDate) {
      if (!event.eventDate || event.datePrecision === "unknown") {
        return false;
      }

      const eventDate = event.eventDate.slice(0, 10);

      if (fromDate && eventDate < fromDate) return false;
      if (toDate && eventDate > toDate) return false;
    }

    return true;
  });

  const sortedEvents = [...filteredEvents].sort(
    (a, b) => getSortTime(b) - getSortTime(a)
  );

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
      <div>
        <p className="text-sm font-medium text-teal-700">
          YOUR HEALTH JOURNEY
        </p>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
          Health timeline
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          Explore your health journey through consultations, investigations,
          treatments and other recorded events.
        </p>
      </div>

      <TimelineFilters
        category={category}
        fromDate={fromDate}
        toDate={toDate}
        onCategoryChange={setCategory}
        onFromDateChange={setFromDate}
        onToDateChange={setToDate}
        onClear={() => {
          setCategory("all");
          setFromDate("");
          setToDate("");
        }}
      />

      {sortedEvents.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white text-xl text-slate-400">
            ◷
          </div>

          <h2 className="mt-4 font-semibold text-slate-800">
            {events.length === 0
              ? "Your timeline is waiting for its first record"
              : "No matching health events"}
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            {events.length === 0
              ? "Health events will appear here as you add information or import medical records."
              : "No events match your selected filters. Try changing or clearing your filters."}
          </p>
        </div>
      ) : (
        <div className="mt-8">
          <div className="relative space-y-7 before:absolute before:bottom-3 before:left-[7px] before:top-2 before:w-px before:bg-slate-200">
            {sortedEvents.map((event) => (
              <TimelineEvent key={event.id} event={event} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
