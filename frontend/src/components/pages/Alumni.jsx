
import { useEffect, useMemo, useState } from "react";
import {
  Users,
  GraduationCap,
  Search,
  ExternalLink,
  BriefcaseBusiness,
  ChevronDown,
} from "lucide-react";

import { alumniData, alumniBatches } from "./data/alumniData";
import MentorshipRequest from "./MentorshipRequest";

const API_URL = "http://localhost:5000/api/alumni";

export default function Alumni() {
  // Draft filter inputs
  const [nameInput, setNameInput] = useState("");
  const [batchInput, setBatchInput] = useState("");
  const [courseInput, setCourseInput] = useState("");
  const [companyInput, setCompanyInput] = useState("");

  // Applied filters (triggered only on "Apply Filters")
  const [appliedFilters, setAppliedFilters] = useState({
    name: "",
    batch: "",
    course: "",
    company: ""
  });

  const handleApplyFilters = (e) => {
    e.preventDefault();
    setAppliedFilters({
      name: nameInput.trim(),
      batch: batchInput,
      course: courseInput,
      company: companyInput
    });
  };

  const handleReset = () => {
    setNameInput("");
    setBatchInput("");
    setCourseInput("");
    setCompanyInput("");
    setAppliedFilters({
      name: "",
      batch: "",
      course: "",
      company: ""
    });
  };

  // Existing mentor data remains unchanged
  const mentors = useMemo(
    () => alumniData.filter((alumnus) => alumnus.isMentor),
    []
  );

  // Dynamic alumni directory data
  const [directory, setDirectory] = useState([]);

  const [page, setPage] = useState(1);

  const [pagination, setPagination] = useState({
    total: 0,
    totalPages: 0,
    limit: 12,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch alumni from MongoDB
  useEffect(() => {
    const controller = new AbortController();

    const fetchAlumni = async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams({
          page: String(page),
          limit: "12",
        });

        if (search.trim()) {
          params.append("search", search.trim());
        }

        if (selectedBatch !== "All") {
          params.append("batch", selectedBatch);
        }

        const response = await fetch(
          `${API_URL}?${params.toString()}`,
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch alumni records.");
        }

        const result = await response.json();

        if (!result.success) {
          throw new Error(
            result.message || "Unable to load alumni records."
          );
        }

        setDirectory(result.data || []);
        setPagination(result.pagination);

      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Alumni fetch error:", err);
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchAlumni();

    return () => controller.abort();
  }, [page, search, selectedBatch]);

  // Reset pagination when search or batch changes
  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  const handleBatchChange = (value) => {
    setSelectedBatch(value);
    setPage(1);
  };

  return (
    <div className="space-y-10">

      {/* SECTION 1: ALUMNI MENTORS */}
      <section>
        <div className="mb-6">
          <div className="flex items-center gap-2">
            <Users size={23} className="text-[#b0802d]" />

            <h2 className="text-2xl font-bold text-[#123b62]">
              Alumni Mentors
            </h2>
          </div>

          <div className="alumni-count-badge">
            Showing {filteredAlumni.length} {filteredAlumni.length === 1 ? "Alumnus" : "Alumni"}
          </div>
        </header>

        {/* Filter Section */}
        <form className="filter-card" onSubmit={handleApplyFilters}>
          <div className="filter-card-header">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#123b62]">
                  <GraduationCap size={25} />
                </div>

                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
                  Mentor
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold text-slate-800">
                {mentor.name}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {mentor.programme} · Batch {mentor.batch}
              </p>

              <div className="mt-4 space-y-2">
                <p className="flex items-start gap-2 text-sm text-slate-600">
                  <BriefcaseBusiness
                    size={16}
                    className="mt-0.5 shrink-0 text-slate-400"
                  />

                  <span>
                    {mentor.role}
                    {mentor.company ? ` · ${mentor.company}` : ""}
                  </span>
                </p>
              </div>

              {mentor.mentorAreas?.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {mentor.mentorAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-600"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              )}

          <div className="filter-grid">
            {/* Filter 1: Name */}
            <div className="filter-field">
              <label htmlFor="alumni-name" className="filter-label">
                Name
              </label>
              <input
                id="alumni-name"
                type="text"
                className="filter-control"
                placeholder="Search by alumni name..."
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
              />
            </div>

            {/* Filter 2: Batch (2024 to 2019) */}
            <div className="filter-field">
              <label htmlFor="alumni-batch" className="filter-label">
                Batch
              </label>
              <select
                id="alumni-batch"
                className="filter-control"
                value={batchInput}
                onChange={(e) => setBatchInput(e.target.value)}
              >
                LinkedIn Profile
                <ExternalLink size={15} />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 2: ALUMNI DIRECTORY */}
      <section>
        <div className="mb-6">
          <div className="flex items-center gap-2">
            <GraduationCap size={24} className="text-[#b0802d]" />

            <h2 className="text-2xl font-bold text-[#123b62]">
              Alumni Directory
            </h2>
          </div>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Explore alumni by graduation year and company. Select a batch
            to view its alumni.
          </p>
        </div>

        {/* SEARCH AND BATCH FILTER */}
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

          {/* Search */}
          <div className="relative w-full sm:max-w-xs">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(event) => handleSearch(event.target.value)}
              placeholder="Search name or company..."
              className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </form>

          {/* Batch Filter */}
          <div className="relative w-full sm:w-56">
            <select
              value={selectedBatch}
              onChange={(event) => handleBatchChange(event.target.value)}
              className="w-full appearance-none rounded-lg border border-slate-200 bg-white px-4 py-2.5 pr-10 text-sm font-medium text-slate-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            >
              <option value="All">All Batches</option>

              {alumniBatches.map((batch) => (
                <option key={batch} value={String(batch)}>
                  Batch {batch}
                </option>
              ))}
            </select>

            <ChevronDown
              size={17}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
          </div>
        </div>

        {/* RECORD COUNT */}
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-800">
              {pagination.total}
            </span>{" "}
            alumni
            {selectedBatch !== "All"
              ? ` · Batch ${selectedBatch}`
              : ""}
          </p>
        </div>

        {/* DIRECTORY TABLE */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[570px] text-left text-sm">
              <thead className="bg-[#123b62] text-white">
                <tr>
                  <th className="px-5 py-4 font-semibold">
                    Name
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Batch
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Company
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {/* LOADING */}
                {loading && (
                  <tr>
                    <td
                      colSpan={3}
                      className="px-5 py-10 text-center text-slate-500"
                    >
                      Loading alumni records...
                    </td>
                  </tr>
                )}

                {/* ERROR */}
                {!loading && error && (
                  <tr>
                    <td
                      colSpan={3}
                      className="px-5 py-10 text-center text-red-600"
                    >
                      {error}
                    </td>
                  </tr>
                )}

                {/* ALUMNI RECORDS */}
                {!loading && !error && directory.length > 0 && (
                  directory.map((alumnus) => (
                    <tr
                      key={alumnus._id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-5 py-4 font-medium text-slate-800">
                        {alumnus.name}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {alumnus.batch}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        <span className="inline-flex items-center gap-2">
                          <BriefcaseBusiness
                            size={15}
                            className="shrink-0 text-slate-400"
                          />

                          {alumnus.company || "Not provided"}
                        </span>
                      </td>
                    </tr>
                  ))
                )}

                {/* EMPTY STATE */}
                {!loading && !error && directory.length === 0 && (
                  <tr>
                    <td
                      colSpan={3}
                      className="px-5 py-10 text-center text-slate-500"
                    >
                      No alumni found for this batch or search.
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>

          {/* PAGINATION */}
          {!loading && !error && pagination.totalPages > 0 && (
            <div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

              <p className="text-sm text-slate-500">
                Page {page} of {pagination.totalPages}
              </p>

              <div className="flex items-center gap-2">

                <button
                  onClick={() =>
                    setPage((current) => Math.max(1, current - 1))
                  }
                  disabled={page === 1}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                <button
                  onClick={() =>
                    setPage((current) =>
                      Math.min(pagination.totalPages, current + 1)
                    )
                  }
                  disabled={page >= pagination.totalPages}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>

              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3: MENTORSHIP REQUEST */}
      <MentorshipRequest />

    </div>
  );
}