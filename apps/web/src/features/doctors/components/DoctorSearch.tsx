
"use client";

import { useMemo, useState } from "react";
import type { Doctor, DoctorAvailability } from "../types";
import DoctorCard from "./DoctorCard";

interface DoctorSearchProps {
  doctors: Doctor[];
  isLoading?: boolean;
  onSearch?: (filters: {
    search: string;
    specialty: string;
    location: string;
    availability: DoctorAvailability | "all";
    verifiedOnly: boolean;
  }) => void;
}

export default function DoctorSearch({
  doctors,
  isLoading = false,
  onSearch,
}: DoctorSearchProps) {
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("all");
  const [location, setLocation] = useState("");
  const [availability, setAvailability] = useState<
    DoctorAvailability | "all"
  >("all");
  const [verifiedOnly, setVerifiedOnly] = useState(true);

  const specialties = useMemo(
    () =>
      Array.from(
        new Set(
          doctors
            .map((doctor) => doctor.specialty.trim())
            .filter(Boolean),
        ),
      ).sort(),
    [doctors],
  );

  const filteredDoctors = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    const normalizedLocation = location.trim().toLowerCase();

    return doctors.filter((doctor) => {
      const matchesSearch =
        !normalizedSearch ||
        doctor.name.toLowerCase().includes(normalizedSearch) ||
        doctor.specialty.toLowerCase().includes(normalizedSearch) ||
        doctor.qualification?.toLowerCase().includes(normalizedSearch);

      const matchesSpecialty =
        specialty === "all" || doctor.specialty === specialty;

      const matchesLocation =
        !normalizedLocation ||
        doctor.location?.toLowerCase().includes(normalizedLocation);

      const matchesAvailability =
        availability === "all" ||
        doctor.availability === availability;

      const matchesVerification =
        !verifiedOnly || doctor.verificationStatus === "verified";

      return (
        matchesSearch &&
        matchesSpecialty &&
        matchesLocation &&
        matchesAvailability &&
        matchesVerification
      );
    });
  }, [
    doctors,
    search,
    specialty,
    location,
    availability,
    verifiedOnly,
  ]);

  function handleSearch() {
    onSearch?.({
      search,
      specialty,
      location,
      availability,
      verifiedOnly,
    });
  }

  function clearFilters() {
    setSearch("");
    setSpecialty("all");
    setLocation("");
    setAvailability("all");
    setVerifiedOnly(true);

    onSearch?.({
      search: "",
      specialty: "all",
      location: "",
      availability: "all",
      verifiedOnly: true,
    });
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">
          Find a doctor
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Search healthcare professionals and explore their profiles.
          Verification status is displayed on each profile.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label
              htmlFor="doctor-search"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Search doctors
            </label>
            <input
              id="doctor-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name, specialty or qualification"
              className="min-h-11 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            />
          </div>

          <div>
            <label
              htmlFor="doctor-specialty"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Specialty
            </label>
            <select
              id="doctor-specialty"
              value={specialty}
              onChange={(event) => setSpecialty(event.target.value)}
              className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-teal-600"
            >
              <option value="all">All specialties</option>
              {specialties.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="doctor-location"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Location
            </label>
            <input
              id="doctor-location"
              type="text"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="Enter city or area"
              className="min-h-11 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal-600"
            />
          </div>

          <div>
            <label
              htmlFor="doctor-availability"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Availability
            </label>
            <select
              id="doctor-availability"
              value={availability}
              onChange={(event) =>
                setAvailability(
                  event.target.value as DoctorAvailability | "all",
                )
              }
              className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-teal-600"
            >
              <option value="all">Any availability</option>
              <option value="available">Available</option>
              <option value="busy">Busy</option>
              <option value="scheduled">Scheduled</option>
              <option value="offline">Offline</option>
            </select>
          </div>

          <div className="flex items-center">
            <label className="flex cursor-pointer items-center gap-3 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={verifiedOnly}
                onChange={(event) => setVerifiedOnly(event.target.checked)}
                className="h-4 w-4 accent-teal-700"
              />
              Show verified doctors only
            </label>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleSearch}
            className="min-h-11 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-800"
          >
            Apply filters
          </button>

          <button
            type="button"
            onClick={clearFilters}
            className="min-h-11 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Clear filters
          </button>
        </div>
      </div>

      <div>
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="font-semibold text-slate-900">
            Search results
          </h2>
          {!isLoading && (
            <span className="text-sm text-slate-500">
              {filteredDoctors.length} results
            </span>
          )}
        </div>

        {isLoading ? (
          <div
            className="rounded-2xl border border-slate-200 bg-white p-10 text-center"
            role="status"
          >
            <p className="text-sm text-slate-600">
              Loading doctor profiles...
            </p>
          </div>
        ) : filteredDoctors.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <h3 className="font-medium text-slate-800">
              No doctors found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              No doctor profiles currently match these filters. Try
              changing your search criteria.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
