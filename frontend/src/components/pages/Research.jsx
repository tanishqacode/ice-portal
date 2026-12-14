
import { useMemo, useState } from "react";
import {
  Search,
  FileText,
  UserRound,
  SlidersHorizontal,
  RotateCcw,
  ArrowUpDown,
  Microscope,
  ExternalLink,
} from "lucide-react";

import { researchData } from "./data/researchData";

export default function Research() {
  const [search, setSearch] = useState("");
  const [year, setYear] = useState("");
  const [faculty, setFaculty] = useState("");
  const [area, setArea] = useState("");
  const [type, setType] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const years = useMemo(
    () =>
      [...new Set(researchData.map((paper) => paper.year))].sort(
        (a, b) => b - a
      ),
    []
  );

  const facultyNames = useMemo(
    () =>
      [...new Set(researchData.map((paper) => paper.faculty))].sort(),
    []
  );

  const researchAreas = useMemo(
    () =>
      [...new Set(researchData.map((paper) => paper.area))].sort(),
    []
  );

  const publicationTypes = useMemo(
    () =>
      [...new Set(researchData.map((paper) => paper.type))].sort(),
    []
  );

  // Apply all filters to the same dataset
  const filteredPapers = useMemo(() => {
    const query = search.trim().toLowerCase();

    const results = researchData.filter((paper) => {
      const searchableText = [
        paper.title,
        ...(paper.authors || []),
        paper.faculty,
        paper.area,
        paper.publication,
        paper.abstract,
        paper.type,
        paper.year,
      ]
        .join(" ")
        .toLowerCase();

      return (
        (!query || searchableText.includes(query)) &&
        (!year || String(paper.year) === year) &&
        (!faculty || paper.faculty === faculty) &&
        (!area || paper.area === area) &&
        (!type || paper.type === type)
      );
    });

    return [...results].sort((a, b) => {
      if (sortBy === "oldest") return a.year - b.year;

      if (sortBy === "title") {
        return a.title.localeCompare(b.title);
      }

      if (sortBy === "faculty") {
        return a.faculty.localeCompare(b.faculty);
      }

      return b.year - a.year;
    });
  }, [search, year, faculty, area, type, sortBy]);

  const resetFilters = () => {
    setSearch("");
    setYear("");
    setFaculty("");
    setArea("");
    setType("");
    setSortBy("newest");
  };

  const hasFilters = search || year || faculty || area || type;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 px-5 py-10 text-white sm:px-8 sm:py-14">
        <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-cyan-300/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-4 flex items-center gap-2 text-sm font-medium text-blue-200">
            <Microscope size={17} />
            ICE Department Portal
            <span className="text-blue-400">/</span>
            Research Repository
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Research &amp; Publications
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
            Explore faculty research publications across instrumentation,
            control systems, automation, sensors, and emerging technologies.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <StatCard
              icon={<FileText size={21} />}
              value={researchData.length}
              label="Sample records"
            />

            <StatCard
              icon={<UserRound size={21} />}
              value={facultyNames.length}
              label="Sample faculty"
            />

            <StatCard
              icon={<Microscope size={21} />}
              value={researchAreas.length}
              label="Research areas"
            />
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-8 sm:py-10">
        {/* Filters */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={20} className="text-blue-700" />
            <h2 className="text-lg font-bold text-slate-900">
              Find research papers
            </h2>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Search by paper title, author, faculty member, publication, or keyword.
          </p>

          <div className="relative mt-5">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search titles, authors, keywords..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            <FilterSelect
              label="Publication year"
              value={year}
              onChange={setYear}
              options={years.map((item) => ({
                value: String(item),
                label: String(item),
              }))}
              placeholder="All years"
            />

            <FilterSelect
              label="Faculty member"
              value={faculty}
              onChange={setFaculty}
              options={facultyNames.map((name) => ({
                value: name,
                label: name,
              }))}
              placeholder="All faculty"
            />

            <FilterSelect
              label="Research area"
              value={area}
              onChange={setArea}
              options={researchAreas.map((item) => ({
                value: item,
                label: item,
              }))}
              placeholder="All research areas"
            />

            <FilterSelect
              label="Publication type"
              value={type}
              onChange={setType}
              options={publicationTypes.map((item) => ({
                value: item,
                label: item,
              }))}
              placeholder="All types"
            />

            <FilterSelect
              label="Sort by"
              value={sortBy}
              onChange={setSortBy}
              options={[
                { value: "newest", label: "Newest first" },
                { value: "oldest", label: "Oldest first" },
                { value: "title", label: "Title (A–Z)" },
                { value: "faculty", label: "Faculty (A–Z)" },
              ]}
              placeholder="Sort results"
              icon={<ArrowUpDown size={15} />}
            />
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
            >
              <RotateCcw size={15} />
              Clear filters
            </button>
          )}
        </section>

        {/* Results summary */}
        <div className="mb-4 mt-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Publications
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Showing {filteredPapers.length} of {researchData.length} records
            </p>
          </div>
        </div>

        {/* Publications table */}
        {filteredPapers.length > 0 ? (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1050px] border-collapse text-left text-sm">
                <thead className="bg-[#123b62] text-white">
                  <tr>
                    <th className="px-4 py-4 font-semibold">S. No.</th>
                    <th className="px-4 py-4 font-semibold">Paper title</th>
                    <th className="px-4 py-4 font-semibold">Authors</th>
                    <th className="px-4 py-4 font-semibold">Faculty</th>
                    <th className="px-4 py-4 font-semibold">Year</th>
                    <th className="px-4 py-4 font-semibold">Research area</th>
                    <th className="px-4 py-4 font-semibold">Type</th>
                    <th className="px-4 py-4 font-semibold">Publication</th>
                    <th className="px-4 py-4 font-semibold">Paper link</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredPapers.map((paper, index) => {
                    const scholarUrl = `https://scholar.google.com/scholar?q=${encodeURIComponent(
                      paper.scholarQuery || paper.title
                    )}`;

                    return (
                      <tr
                        key={paper.id}
                        className="transition hover:bg-blue-50/60"
                      >
                        <td className="whitespace-nowrap px-4 py-4 text-slate-500">
                          {index + 1}
                        </td>

                        <td className="max-w-xs px-4 py-4">
                          <p className="font-semibold leading-6 text-slate-900">
                            {paper.title}
                          </p>

                          <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">
                            {paper.abstract}
                          </p>
                        </td>

                        <td className="min-w-48 px-4 py-4 text-slate-700">
                          {(paper.authors || []).join(", ")}
                        </td>

                        <td className="whitespace-nowrap px-4 py-4 text-slate-700">
                          {paper.faculty}
                        </td>

                        <td className="px-4 py-4 text-slate-700">
                          {paper.year}
                        </td>

                        <td className="px-4 py-4">
                          <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                            {paper.area}
                          </span>
                        </td>

                        <td className="whitespace-nowrap px-4 py-4 text-slate-700">
                          {paper.type}
                        </td>

                        <td className="min-w-52 px-4 py-4 text-slate-600">
                          {paper.publication}
                        </td>

                        <td className="px-4 py-4">
                          <a
                            href={scholarUrl}
                            target="_blank"
                            rel="noreferrer"
                            title="Search this title on Google Scholar"
                            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-blue-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-800"
                          >
                            Find paper
                            <ExternalLink size={13} />
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-500">
              Scroll horizontally to view all columns on smaller screens.
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <Search size={32} className="mx-auto text-slate-400" />

            <h3 className="mt-4 text-lg font-bold text-slate-800">
              No publications found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Try another search term or remove one or more filters.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
            >
              Reset filters
            </button>
          </div>
        )}

        <p className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900">
          Demo notice: the supplied publication records are sample data.
          Google Scholar links search for a title and do not verify that
          a publication exists. Verify the records before publishing them
          as official department information.
        </p>
      </main>
    </div>
  );
}

function StatCard({ icon, value, label }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
      <span className="text-cyan-200">{icon}</span>

      <div>
        <p className="text-xl font-bold">{value}</p>
        <p className="text-xs text-blue-100">{label}</p>
      </div>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
  placeholder,
  icon,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            {icon}
          </span>
        )}

        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full rounded-xl border border-slate-200 bg-white py-3 pr-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${
            icon ? "pl-9" : "pl-3"
          }`}
        >
          <option value={label === "Sort by" ? "newest" : ""}>
            {placeholder}
          </option>

          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
