


// import { useMemo, useState } from "react";
// import {
//   Users,
//   GraduationCap,
//   Search,
//   ExternalLink,
//   BriefcaseBusiness,
//   ChevronDown,
// } from "lucide-react";
// import { alumniData, alumniBatches } from "./data/alumniData";
// import MentorshipRequest from "./MentorshipRequest";

// export default function Alumni() {
//   const [selectedBatch, setSelectedBatch] = useState("All");
//   const [search, setSearch] = useState("");

//   const mentors = useMemo(
//     () => alumniData.filter((alumnus) => alumnus.isMentor),
//     []
//   );

//   const directory = useMemo(() => {
//     return alumniData.filter((alumnus) => {
//       const matchesBatch =
//         selectedBatch === "All" ||
//         String(alumnus.batch) === selectedBatch;

//       const matchesSearch =
//         alumnus.name.toLowerCase().includes(search.toLowerCase()) ||
//         alumnus.programme.toLowerCase().includes(search.toLowerCase());

//       return matchesBatch && matchesSearch;
//     });
//   }, [selectedBatch, search]);

//   return (
//     <div className="space-y-10">
//       {/* SECTION 1: ALUMNI MENTORS */}
//       <section>
//         <div className="mb-6">
//           <div className="flex items-center gap-2">
//             <Users size={23} className="text-[#b0802d]" />
//             <h2 className="text-2xl font-bold text-[#123b62]">
//               Alumni Mentors
//             </h2>
//           </div>

//           <p className="mt-2 text-sm leading-6 text-slate-500">
//             Learn from our alumni. Connect with mentors who have volunteered
//             to guide students in academics, careers and research.
//           </p>
//         </div>

//         <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
//           {mentors.map((mentor) => (
//             <article
//               key={mentor.id}
//               className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
//             >
//               <div className="flex items-start justify-between gap-3">
//                 <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#123b62]">
//                   <GraduationCap size={25} />
//                 </div>

//                 <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
//                   Mentor
//                 </span>
//               </div>

//               <h3 className="mt-4 text-lg font-bold text-slate-800">
//                 {mentor.name}
//               </h3>

//               <p className="mt-1 text-sm text-slate-500">
//                 {mentor.programme} · Batch {mentor.batch}
//               </p>

//               <div className="mt-4 space-y-2">
//                 <p className="flex items-start gap-2 text-sm text-slate-600">
//                   <BriefcaseBusiness
//                     size={16}
//                     className="mt-0.5 shrink-0 text-slate-400"
//                   />
//                   <span>
//                     {mentor.role}
//                     {mentor.company ? ` · ${mentor.company}` : ""}
//                   </span>
//                 </p>
//               </div>

//               {mentor.mentorAreas?.length > 0 && (
//                 <div className="mt-4 flex flex-wrap gap-2">
//                   {mentor.mentorAreas.map((area) => (
//                     <span
//                       key={area}
//                       className="rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-600"
//                     >
//                       {area}
//                     </span>
//                   ))}
//                 </div>
//               )}

//               <a
//                 href={mentor.linkedin}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="mt-5 inline-flex items-center gap-2 border-t border-slate-100 pt-4 text-sm font-semibold text-[#123b62] hover:text-[#b0802d]"
//               >
//                 LinkedIn Profile
//                 <ExternalLink size={15} />
//               </a>
//             </article>
//           ))}
//         </div>
//       </section>

//       {/* SECTION 2: ALUMNI DIRECTORY */}
//       <section>
//         <div className="mb-6">
//           <div className="flex items-center gap-2">
//             <GraduationCap size={24} className="text-[#b0802d]" />
//             <h2 className="text-2xl font-bold text-[#123b62]">
//               Alumni Directory
//             </h2>
//           </div>

//           <p className="mt-2 text-sm leading-6 text-slate-500">
//             Explore alumni by graduation year and programme. Select a batch
//             to view its alumni.
//           </p>
//         </div>

//         <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//           <div className="relative w-full sm:max-w-xs">
//             <Search
//               size={17}
//               className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//             />
//             <input
//               type="text"
//               value={search}
//               onChange={(event) => setSearch(event.target.value)}
//               placeholder="Search name or programme..."
//               className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
//             />
//           </div>

//           <div className="relative w-full sm:w-56">
//             <select
//               value={selectedBatch}
//               onChange={(event) => setSelectedBatch(event.target.value)}
//               className="w-full appearance-none rounded-lg border border-slate-200 bg-white px-4 py-2.5 pr-10 text-sm font-medium text-slate-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
//             >
//               <option value="All">All Batches</option>
//               {alumniBatches.map((batch) => (
//                 <option key={batch} value={String(batch)}>
//                   Batch {batch}
//                 </option>
//               ))}
//             </select>

//             <ChevronDown
//               size={17}
//               className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
//             />
//           </div>
//         </div>

//         <div className="mb-3 flex items-center justify-between">
//           <p className="text-sm text-slate-500">
//             Showing{" "}
//             <span className="font-semibold text-slate-800">
//               {directory.length}
//             </span>{" "}
//             alumni
//             {selectedBatch !== "All" ? ` · Batch ${selectedBatch}` : ""}
//           </p>
//         </div>

//         <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
//           <div className="overflow-x-auto">
//             <table className="w-full min-w-[570px] text-left text-sm">
//               <thead className="bg-[#123b62] text-white">
//                 <tr>
//                   <th className="px-5 py-4 font-semibold">Name</th>
//                   <th className="px-5 py-4 font-semibold">Batch</th>
//                   <th className="px-5 py-4 font-semibold">Programme</th>
//                   <th className="px-5 py-4 font-semibold">LinkedIn</th>
//                 </tr>
//               </thead>

//               <tbody className="divide-y divide-slate-100">
//                 {directory.map((alumnus) => (
//                   <tr
//                     key={alumnus.id}
//                     className="transition hover:bg-slate-50"
//                   >
//                     <td className="px-5 py-4 font-medium text-slate-800">
//                       {alumnus.name}
//                     </td>

//                     <td className="px-5 py-4 text-slate-600">
//                       {alumnus.batch}
//                     </td>

//                     <td className="px-5 py-4 text-slate-600">
//                       {alumnus.programme}
//                     </td>

//                     <td className="px-5 py-4">
//                       {alumnus.linkedin ? (
//                         <a
//                           href={alumnus.linkedin}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="inline-flex items-center gap-2 font-medium text-[#123b62] hover:text-[#b0802d]"
//                         >
//                           View Profile
//                           <ExternalLink size={14} />
//                         </a>
//                       ) : (
//                         <span className="text-slate-400">
//                           Not provided
//                         </span>
//                       )}
//                     </td>
//                   </tr>
//                 ))}

//                 {directory.length === 0 && (
//                   <tr>
//                     <td
//                       colSpan={4}
//                       className="px-5 py-10 text-center text-slate-500"
//                     >
//                       No alumni found for this batch or search.
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </section>
//       <MentorshipRequest />
//     </div>
//   );
// }

import React, { useState, useMemo } from 'react';

const RAW_COMPANIES = [
  "FinIQ", "BMW Group", "GAIL", "Bosch", "Siemens EDA", "Reliance Industries Limited",
  "Wipro", "Infosys", "Deloitte", "Arizona State University", "IOCL", "Amazon",
  "TigerAnalytics", "P&G", "Media.net", "Cipla", "Capgemini", "Microsoft",
  "Maruti Suzuki", "IIM Indore", "Polestar Solutions", "IISc Bangalore",
  "American Express", "Coordinator at ALLEN Abu Dhabi Center (UAE)", "EXL", "ZS",
  "University of South Australia", "Vedanta", "ONGC", "George Mason University",
  "Samsung Engineering", "GAIL INDIA", "Asian Paints", "HPCL", "UKG", "Skillfield",
  "L&T Hydrocarbon Engineering", "Ericsson", "VIDYAMANDIR classes", "Keirton Inc.",
  "Chambal fertilizer", "Godrej Properties Limited", "BARC", "Hindustan Zinc",
  "MyGate", "Omnicom", "Technip Energies", "NOVARTIS", "Accenture",
  "Vedanta (Bharat Alumunium Company)", "Power Finance Corporation",
  "Caelius Consulting", "Cloud Engineer", "UPSC Preparation", "Schneider Electric",
  "Nucleus Software Engineer", "SPJIMR", "National Australia Bank",
  "Sesa Goa Iron Core/Vedanta", "Ocado Technology", "Definity", "Deloitte USI",
  "Theorem Digital Solutions", "Infinite Computer Solutions",
  "Pursuing MBA at IIM Indore", "Fluor Daniel India Pvt. Ltd.", "EY", "IIM",
  "Qualcomm", "Samsung Semiconductor", "Airbus", "Phonepe", "Finlight", "NTPC",
  "Zeta", "AgFirst Farm Credit Bank", "Zscaler Mohali", "Tata", "United Airlines",
  "Delhivery", "Goldman Sachs", "University of Victoria", "MBA", "IIM Trichy",
  "TATA 1mg", "Reliance", "BusPas Inc", "Metronomic", "Zolve",
  "Air Liquide E&C Delhi", "Mastmelon", "Clear Trail Technologies", "Optum",
  "Securiton AG", "Mphasis", "Amazon Web Services (AWS)", "Sirionlabs",
  "Lloyds Tech Centre India", "Air Liquide", "Indian Oil Corporation", "Best Buy",
  "Info Edge India Ltd.", "Flash.co", "Crackle Technologies", "Sigmoid", "Infoedge",
  "Arintra", "SourceEase HR Services Pvt. Ltd.", "Stealth Startup",
  "Instant Systems", "Wipro Gallagher Soln", "Oracle", "Lowe's", "FundedNext",
  "Genpact", "Build++", "Godrej Capital", "ClayHR", "Texas Instruments", "Tredence",
  "Technip", "MetLife", "Sanofi", "Engineers India Limited", "Simpl", "SYREN",
  "Aon", "Ava Labs", "LTIMindtree", "Pursuing masters", "JK Tyres",
  "University of Canterbury New Zealand", "Physics Wallah", "Sprinklr",
  "Cairn Oil and Gas", "Samsung", "Career break", "Samsung R&D", "Think Gas",
  "Lentra", "NUBERG Engineering Ltd.", "Intract", "CGI", "NAV India", "EIL",
  "WINZO", "Niyo Solutions", "0xPPL", "SIGN3", "ARM", "Zomato", "Incedo",
  "Bizongo", "DevTron Labs", "Standard Chartered Bank", "Trendo", "Signify",
  "Antier Solutions", "Hexaware Technologies", "Zethic Technologies",
  "Samsung E&A", "PW", "Infineon", "EdgeVerve", "M2P Fintech", "Delloitte",
  "Zcaler", "Halston Softwares", "Flipkart", "Trianz", "Delloitte USI", "BPCL",
  "Mroads", "Menlo Security", "NatWest", "NPCIL", "Samsung E&A India",
  "Associate Product Manager", "Project Trainee", "Management Trainee",
  "ZS Associates", "Reliability Engineer", "Reliance Industries", "AtkinsRéalis",
  "Air India", "Branae Enterprises", "FMS Delhi", "EY GDS", "Procol", "QBIT Labs",
  "JKCement", "TCS", "Hestabit", "Freecharge-Axis Bank", "GreyB", "Incedo Inc",
  "Aarti Industries Ltd.", "Incereff", "BharatPe", "Google", "Johnson Controls",
  "Care Health Insurance", "HPCL Rajasthan Refinery", "Nayara Energy", "Contify",
  "HBWSL", "ACME", "NFThing", "Adani Infrastructure", "HPCL Mittal Energy Limited",
  "FamPay", "Technip Energy", "Synopsys", "upGrad", "HMEL", "Jungle Works",
  "Hike Education", "Terobots Enterprises Pvt. Ltd.", "Ashok Leyland",
  "Orangewood", "ServiceNow", "Optum India", "Grazitti Interactive",
  "Walmart Global Tech", "Trianz Digital", "WRITO Education",
  "PI Industries Limited", "Mecon", "Govt. Office Ludhiana", "Shorthills AI",
  "Ensuredit", "Moody's", "Not Working", "GATE Preparation", "Mecon Limited",
  "Adani Group", "Nayara", "Wealthy", "SRF Limited", "Samsung Noida",
  "Sustainability Economics", "MountBlue Technologies", "Terobots Enterprises",
  "Indian Space Association", "TATA Consulting Engineers Limited", "Advarisk",
  "Tally Solutions", "CDAC Bengaluru"
];

// Deduplicated, sorted alphabetically, with "Others" pinned at the end
const COMPANY_OPTIONS = [
  ...Array.from(new Set(RAW_COMPANIES)).sort((a, b) => a.localeCompare(b)),
  "Others"
];

const BATCH_OPTIONS = ["2024", "2023", "2022", "2021", "2020", "2019"];
const COURSE_OPTIONS = ["B.Tech", "M.Tech"];

// Sample placeholder data — replace with your API response
const SAMPLE_ALUMNI = [
  {
    id: 1,
    name: "Aarav Sharma",
    batch: "2024",
    course: "B.Tech",
    branch: "Instrumentation & Control Engineering",
    company: "Texas Instruments",
    role: "Analog Design Engineer",
    location: "Bengaluru",
    linkedin: "https://linkedin.com"
  },
  {
    id: 2,
    name: "Priya Nair",
    batch: "2023",
    course: "B.Tech",
    branch: "Instrumentation & Control Engineering",
    company: "Reliance Industries Limited",
    role: "Graduate Engineer Trainee",
    location: "Jamnagar",
    linkedin: "https://linkedin.com"
  },
  {
    id: 3,
    name: "Rohan Verma",
    batch: "2022",
    course: "M.Tech",
    branch: "Control & Instrumentation",
    company: "Siemens EDA",
    role: "Member of Technical Staff",
    location: "Noida",
    linkedin: "https://linkedin.com"
  },
  {
    id: 4,
    name: "Simran Kaur",
    batch: "2021",
    course: "B.Tech",
    branch: "Instrumentation & Control Engineering",
    company: "Deloitte USI",
    role: "Senior Consultant",
    location: "Gurugram",
    linkedin: "https://linkedin.com"
  },
  {
    id: 5,
    name: "Vikramaditya Singh",
    batch: "2020",
    course: "B.Tech",
    branch: "Instrumentation & Control Engineering",
    company: "IOCL",
    role: "Instrumentation Officer",
    location: "Panipat",
    linkedin: "https://linkedin.com"
  },
  {
    id: 6,
    name: "Neha Gupta",
    batch: "2019",
    course: "M.Tech",
    branch: "Industrial Automation",
    company: "Qualcomm",
    role: "Senior Hardware Engineer",
    location: "Hyderabad",
    linkedin: "https://linkedin.com"
  }
];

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

  const filteredAlumni = useMemo(() => {
    const knownCompanies = new Set(COMPANY_OPTIONS.filter((c) => c !== "Others"));

    return SAMPLE_ALUMNI.filter((alum) => {
      const matchesName =
        !appliedFilters.name ||
        alum.name.toLowerCase().includes(appliedFilters.name.toLowerCase());

      const matchesBatch =
        !appliedFilters.batch || alum.batch === appliedFilters.batch;

      const matchesCourse =
        !appliedFilters.course ||
        alum.course.toLowerCase() === appliedFilters.course.toLowerCase();

      const matchesCompany = (() => {
        if (!appliedFilters.company) return true;
        if (appliedFilters.company === "Others") {
          return !knownCompanies.has(alum.company);
        }
        return alum.company === appliedFilters.company;
      })();

      return matchesName && matchesBatch && matchesCourse && matchesCompany;
    });
  }, [appliedFilters]);

  return (
    <div className="alumni-page">
      <style>{`
        .alumni-page {
          min-height: 100vh;
          background-color: #f8fafc;
          color: #0f172a;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          padding: 2rem 2.25rem;
        }

        .alumni-container {
          max-width: 1240px;
          margin: 0 auto;
        }

        /* Header Section */
        .alumni-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          padding-bottom: 1.25rem;
          border-bottom: 1px solid #e2e8f0;
          margin-bottom: 1.75rem;
        }

        .alumni-title-group {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .alumni-title {
          font-size: 1.85rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          margin: 0;
          color: #0f172a;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .alumni-title span {
          color: #0b69a3;
        }

        .alumni-title-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: #e0f2fe;
          color: #0b69a3;
        }

        .alumni-subtitle {
          font-size: 0.9rem;
          color: #64748b;
          margin: 0.25rem 0 0 0;
        }

        .alumni-count-badge {
          background: #ffffff;
          border: 1px solid #cbd5e1;
          color: #334155;
          font-size: 0.85rem;
          font-weight: 600;
          padding: 0.45rem 0.9rem;
          border-radius: 999px;
          box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
        }

        /* Filter Card */
        .filter-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-top: 3px solid #0b69a3;
          border-radius: 12px;
          padding: 1.5rem 1.75rem;
          box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04);
          margin-bottom: 1.5rem;
        }

        .filter-card-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #0b69a3;
          font-weight: 600;
          font-size: 1.05rem;
          margin-bottom: 1.25rem;
        }

        .filter-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1.15rem;
          margin-bottom: 1.35rem;
        }

        @media (max-width: 992px) {
          .filter-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 576px) {
          .filter-grid {
            grid-template-columns: 1fr;
          }
        }

        .filter-field {
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
        }

        .filter-label {
          font-size: 0.85rem;
          font-weight: 600;
          color: #334155;
        }

        .filter-control {
          height: 42px;
          padding: 0 0.85rem;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          font-size: 0.92rem;
          color: #0f172a;
          background-color: #f8fafc;
          transition: all 0.18s ease;
          width: 100%;
          box-sizing: border-box;
        }

        .filter-control:hover {
          border-color: #94a3b8;
          background-color: #ffffff;
        }

        .filter-control:focus {
          outline: none;
          border-color: #0b69a3;
          background-color: #ffffff;
          box-shadow: 0 0 0 3px rgba(11, 105, 163, 0.14);
        }

        .filter-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .btn-apply {
          background-color: #0b69a3;
          color: #ffffff;
          border: 1px solid #095585;
          border-radius: 8px;
          padding: 0.6rem 1.35rem;
          font-size: 0.92rem;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.18s ease, transform 0.1s ease;
        }

        .btn-apply:hover {
          background-color: #085280;
        }

        .btn-apply:active {
          transform: translateY(1px);
        }

        .btn-reset {
          background-color: #f1f5f9;
          color: #475569;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          padding: 0.6rem 1.25rem;
          font-size: 0.92rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.18s ease;
        }

        .btn-reset:hover {
          background-color: #e2e8f0;
          color: #1e293b;
        }

        /* Info Banner */
        .info-banner {
          display: flex;
          align-items: center;
          gap: 0.9rem;
          background: linear-gradient(90deg, #eff6ff 0%, #f0f9ff 100%);
          border: 1px solid #bae6fd;
          border-left: 4px solid #0b69a3;
          border-radius: 10px;
          padding: 0.95rem 1.25rem;
          margin-bottom: 1.75rem;
        }

        .info-icon {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background-color: #0b69a3;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.9rem;
          flex-shrink: 0;
        }

        .info-title {
          font-size: 0.94rem;
          font-weight: 700;
          color: #0b69a3;
          margin: 0 0 0.15rem 0;
        }

        .info-desc {
          font-size: 0.85rem;
          color: #334155;
          margin: 0;
        }

        /* Alumni Directory Grid */
        .alumni-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.25rem;
        }

        @media (max-width: 992px) {
          .alumni-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 640px) {
          .alumni-grid {
            grid-template-columns: 1fr;
          }
        }

        .alumni-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
        }

        .alumni-card:hover {
          transform: translateY(-2px);
          border-color: #bae6fd;
          box-shadow: 0 8px 20px rgba(15, 23, 42, 0.06);
        }

        .alumni-card-top {
          display: flex;
          align-items: flex-start;
          gap: 0.85rem;
          margin-bottom: 1rem;
        }

        .alumni-avatar {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          background: #e0f2fe;
          color: #0b69a3;
          font-weight: 700;
          font-size: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .alumni-name {
          font-size: 1.02rem;
          font-weight: 700;
          color: #0f172a;
          margin: 0 0 0.2rem 0;
        }

        .alumni-meta {
          font-size: 0.82rem;
          color: #64748b;
          margin: 0;
        }

        .alumni-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
          margin-bottom: 1rem;
        }

        .tag-company {
          background: #f0f9ff;
          color: #0369a1;
          border: 1px solid #bae6fd;
          font-size: 0.78rem;
          font-weight: 600;
          padding: 0.25rem 0.6rem;
          border-radius: 6px;
        }

        .tag-role {
          background: #f8fafc;
          color: #475569;
          border: 1px solid #e2e8f0;
          font-size: 0.78rem;
          font-weight: 500;
          padding: 0.25rem 0.6rem;
          border-radius: 6px;
        }

        .alumni-card-footer {
          padding-top: 0.8rem;
          border-top: 1px solid #f1f5f9;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.82rem;
          color: #64748b;
        }

        .linkedin-link {
          color: #0b69a3;
          font-weight: 600;
          text-decoration: none;
        }

        .linkedin-link:hover {
          text-decoration: underline;
        }

        .empty-state {
          background: #ffffff;
          border: 1px dashed #cbd5e1;
          border-radius: 12px;
          padding: 3rem 1.5rem;
          text-align: center;
          color: #64748b;
        }
      `}</style>

      <div className="alumni-container">
        {/* Heading: Alumni Connect */}
        <header className="alumni-header">
          <div>
            <div className="alumni-title-group">
              <h1 className="alumni-title">
                Alumni <span>Connect</span>
              </h1>
              <span className="alumni-title-icon" aria-hidden="true">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
            </div>
            <p className="alumni-subtitle">
              Search and connect with graduates across batches, programs, and organizations
            </p>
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
              <path d="M3 4c2.01 2.59 7 9 7 9v7h4v-7s4.98-6.41 7-9H3z" />
            </svg>
            <span>Filters</span>
          </div>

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
                <option value="">All Batches (2019 - 2024)</option>
                {BATCH_OPTIONS.map((batch) => (
                  <option key={batch} value={batch}>
                    {batch}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter 3: Course (B.Tech or M.Tech) */}
            <div className="filter-field">
              <label htmlFor="alumni-course" className="filter-label">
                Course
              </label>
              <select
                id="alumni-course"
                className="filter-control"
                value={courseInput}
                onChange={(e) => setCourseInput(e.target.value)}
              >
                <option value="">All Courses</option>
                {COURSE_OPTIONS.map((course) => (
                  <option key={course} value={course}>
                    {course}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter 4: Company / Organization */}
            <div className="filter-field">
              <label htmlFor="alumni-company" className="filter-label">
                Company / Organization
              </label>
              <select
                id="alumni-company"
                className="filter-control"
                value={companyInput}
                onChange={(e) => setCompanyInput(e.target.value)}
              >
                <option value="">All Companies</option>
                {COMPANY_OPTIONS.map((company) => (
                  <option key={company} value={company}>
                    {company}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="filter-actions">
            <button type="submit" className="btn-apply">
              Apply Filters
            </button>
            <button type="button" className="btn-reset" onClick={handleReset}>
              Reset
            </button>
          </div>
        </form>

        {/* Subtle Formal Notice Banner */}
        <div className="info-banner">
          <div className="info-icon" aria-hidden="true">
            i
          </div>
          <div>
            <p className="info-title">Alumni Directory & Mentorship</p>
            <p className="info-desc">
              Filter by batch, degree program, or current organization to explore career trajectories and connect with alumni.
            </p>
          </div>
        </div>

        {/* Directory Results */}
        {filteredAlumni.length > 0 ? (
          <div className="alumni-grid">
            {filteredAlumni.map((alum) => {
              const initials = alum.name
                .split(" ")
                .map((part) => part[0])
                .join("")
                .slice(0, 2)
                .toUpperCase();

              return (
                <div key={alum.id} className="alumni-card">
                  <div>
                    <div className="alumni-card-top">
                      <div className="alumni-avatar">{initials}</div>
                      <div>
                        <h3 className="alumni-name">{alum.name}</h3>
                        <p className="alumni-meta">
                          {alum.course} &bull; Batch of {alum.batch}
                        </p>
                      </div>
                    </div>

                    <div className="alumni-tags">
                      <span className="tag-company">{alum.company}</span>
                      {alum.role && <span className="tag-role">{alum.role}</span>}
                    </div>
                  </div>

                  <div className="alumni-card-footer">
                    <span>{alum.location || alum.branch}</span>
                    {alum.linkedin && (
                      <a
                        href={alum.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="linkedin-link"
                      >
                        Connect &rarr;
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <p style={{ fontWeight: 600, color: "#334155", marginBottom: "0.35rem" }}>
              No matching alumni records found
            </p>
            <p style={{ fontSize: "0.88rem", margin: 0 }}>
              Try adjusting your search criteria or click Reset to view all records.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}