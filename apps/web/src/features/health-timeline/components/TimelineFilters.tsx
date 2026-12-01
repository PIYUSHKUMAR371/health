


import type { TimelineCategory } from "../types";

export type TimelineFilterCategory = TimelineCategory | "all";

interface TimelineFiltersProps {
  category: TimelineFilterCategory;
  fromDate: string;
  toDate: string;
  onCategoryChange: (value: TimelineFilterCategory) => void;
  onFromDateChange: (value: string) => void;
  onToDateChange: (value: string) => void;
  onClear: () => void;
}

const categories: {
  value: TimelineFilterCategory;
  label: string;
}[] = [
  { value: "all", label: "All categories" },
  { value: "consultation", label: "Consultations" },
  { value: "diagnosis", label: "Diagnoses" },
  { value: "medication", label: "Medications" },
  { value: "allergy", label: "Allergies" },
  { value: "laboratory", label: "Laboratory" },
  { value: "imaging", label: "Imaging" },
  { value: "procedure", label: "Procedures" },
  { value: "immunization", label: "Immunizations" },
  { value: "screening", label: "Screenings" },
  { value: "other", label: "Other" },
];

export default function TimelineFilters({
  category,
  fromDate,
  toDate,
  onCategoryChange,
  onFromDateChange,
  onToDateChange,
  onClear,
}: TimelineFiltersProps) {
  return (
    <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-semibold text-slate-900">Filter timeline</h2>
          <p className="mt-1 text-sm text-slate-500">
            Narrow down your health events by category or date.
          </p>
        </div>

        <button
          type="button"
          onClick={onClear}
          disabled={category === "all" && !fromDate && !toDate}
          className="w-fit text-sm font-medium text-teal-700 hover:text-teal-900 disabled:cursor-not-allowed disabled:text-slate-400"
        >
          Clear filters
        </button>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="timeline-category" className="mb-2 block text-sm font-medium text-slate-700">
            Category
          </label>
          <select
            id="timeline-category"
            value={category}
            onChange={(event) =>
              onCategoryChange(event.target.value as TimelineFilterCategory)
            }
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-800 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
          >
            {categories.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="timeline-from" className="mb-2 block text-sm font-medium text-slate-700">
            From date
          </label>
          <input
            id="timeline-from"
            type="date"
            value={fromDate}
            max={toDate || undefined}
            onChange={(event) => onFromDateChange(event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-800 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
          />
        </div>

        <div>
          <label htmlFor="timeline-to" className="mb-2 block text-sm font-medium text-slate-700">
            To date
          </label>
          <input
            id="timeline-to"
            type="date"
            value={toDate}
            min={fromDate || undefined}
            onChange={(event) => onToDateChange(event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-800 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
          />
        </div>
      </div>

      {(fromDate || toDate) && (
        <p className="mt-3 text-xs text-slate-500">
          Events without a known date cannot be matched against a date range.
        </p>
      )}
    </section>
  );
}
