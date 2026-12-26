
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Filter,
  Download,
  MoreHorizontal,
  Mail,
  FileText,
  X,
  UserPlus,
} from "lucide-react";

type Status = "Applied" | "Interview" | "Selected" | "Rejected";

type Candidate = {
  id: number;
  name: string;
  email: string;
  role: string;
  score: number;
  status: Status;
  experience: string;
  date: string;
};

const initialCandidates: Candidate[] = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    role: "Frontend Developer",
    score: 96,
    status: "Interview",
    experience: "3 Years",
    date: "Dec 20, 2026",
  },
  {
    id: 2,
    name: "Ananya Patel",
    email: "ananya@gmail.com",
    role: "Full Stack Developer",
    score: 92,
    status: "Selected",
    experience: "2 Years",
    date: "Dec 19, 2026",
  },
  {
    id: 3,
    name: "Arjun Mehta",
    email: "arjun@gmail.com",
    role: "Backend Developer",
    score: 88,
    status: "Applied",
    experience: "1 Year",
    date: "Dec 18, 2026",
  },
  {
    id: 4,
    name: "Sneha Desai",
    email: "sneha@gmail.com",
    role: "UI/UX Designer",
    score: 74,
    status: "Rejected",
    experience: "2 Years",
    date: "Dec 17, 2026",
  },
  {
    id: 5,
    name: "Amit Verma",
    email: "amit@gmail.com",
    role: "Frontend Developer",
    score: 91,
    status: "Applied",
    experience: "4 Years",
    date: "Dec 16, 2026",
  },
];

const statusStyles: Record<Status, string> = {
  Applied: "bg-blue-500/10 text-blue-400",
  Interview: "bg-yellow-500/10 text-yellow-400",
  Selected: "bg-emerald-500/10 text-emerald-400",
  Rejected: "bg-red-500/10 text-red-400",
};

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState(initialCandidates);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);

  const [newCandidate, setNewCandidate] = useState({
    name: "",
    email: "",
    role: "",
    experience: "",
  });

  const filteredCandidates = useMemo(() => {
    return candidates.filter((candidate) => {
      const matchesSearch =
        candidate.name.toLowerCase().includes(search.toLowerCase()) ||
        candidate.role.toLowerCase().includes(search.toLowerCase()) ||
        candidate.email.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        filter === "All" || candidate.status === filter;

      return matchesSearch && matchesStatus;
    });
  }, [candidates, search, filter]);

  function updateStatus(id: number, status: Status) {
    setCandidates((previous) =>
      previous.map((candidate) =>
        candidate.id === id ? { ...candidate, status } : candidate
      )
    );
  }

  function addCandidate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const candidate: Candidate = {
      id: Date.now(),
      ...newCandidate,
      score: 0,
      status: "Applied",
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    };

    setCandidates((previous) => [candidate, ...previous]);

    setNewCandidate({
      name: "",
      email: "",
      role: "",
      experience: "",
    });

    setShowModal(false);
  }

  return (
    <div className="space-y-7 text-white">

      {/* Page Heading */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Candidates</h1>
          <p className="mt-2 text-sm text-gray-400">
            Manage and track all your job applicants.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-3 text-sm font-medium hover:bg-violet-700"
        >
          <Plus size={18} />
          Add Candidate
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total", value: candidates.length },
          {
            label: "Applied",
            value: candidates.filter(c => c.status === "Applied").length,
          },
          {
            label: "Interview",
            value: candidates.filter(c => c.status === "Interview").length,
          },
          {
            label: "Selected",
            value: candidates.filter(c => c.status === "Selected").length,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-white/10 bg-[#111318] p-5"
          >
            <p className="text-sm text-gray-400">{item.label}</p>
            <h2 className="mt-3 text-2xl font-bold">{item.value}</h2>
          </div>
        ))}
      </div>

      {/* Search and Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#111318] p-4">

        <div className="flex items-center gap-3 rounded-lg border border-white/10 px-4 py-3">
          <Search size={18} className="text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search candidates..."
            className="w-64 bg-transparent text-sm outline-none placeholder:text-gray-500"
          />
        </div>

        <div className="flex items-center gap-3">
          <Filter size={18} className="text-gray-400" />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-lg border border-white/10 bg-[#181B23] px-4 py-3 text-sm outline-none"
          >
            <option value="All">All Status</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>

          <button
            onClick={() => {
              const csv = [
                ["Name", "Email", "Role", "Score", "Status", "Experience"],
                ...filteredCandidates.map(c => [
                  c.name, c.email, c.role, String(c.score),
                  c.status, c.experience
                ])
              ].map(row => row.map(value => `"${value.replace(/"/g, '""')}"`).join(",")).join("\n");

              const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
              const url = URL.createObjectURL(blob);
              const link = document.createElement("a");
              link.href = url;
              link.download = "candidates.csv";
              link.click();
              URL.revokeObjectURL(url);
            }}
            className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-3 text-sm hover:bg-white/5"
          >
            <Download size={17} />
            Export
          </button>
        </div>
      </div>

      {/* Candidates Table */}
      <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#111318]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/10 text-gray-400">
            <tr>
              <th className="p-5">Candidate</th>
              <th className="p-5">Position</th>
              <th className="p-5">Experience</th>
              <th className="p-5">AI Score</th>
              <th className="p-5">Status</th>
              <th className="p-5">Applied Date</th>
            </tr>
          </thead>

          <tbody>
            {filteredCandidates.map((candidate) => (
              <tr
                key={candidate.id}
                className="border-b border-white/5 hover:bg-white/2"
              >
                <td className="p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-500/20 font-semibold text-violet-400">
                      {candidate.name.charAt(0)}
                    </div>

                    <div>
                      <p className="font-medium">{candidate.name}</p>
                      <p className="mt-1 text-xs text-gray-500">
                        {candidate.email}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="p-5 text-gray-300">{candidate.role}</td>
                <td className="p-5 text-gray-400">{candidate.experience}</td>

                <td className="p-5">
                  <span className="font-semibold text-violet-400">
                    {candidate.score === 0 ? "Pending" : `${candidate.score}%`}
                  </span>
                </td>

                <td className="p-5">
                  <select
                    value={candidate.status}
                    onChange={(e) =>
                      updateStatus(candidate.id, e.target.value as Status)
                    }
                    className={`rounded-full border-0 px-3 py-2 text-xs outline-none ${statusStyles[candidate.status]} bg-[#181B23]`}
                  >
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Selected">Selected</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </td>

                <td className="p-5 text-gray-400">{candidate.date}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredCandidates.length === 0 && (
          <div className="p-12 text-center text-gray-500">
            No candidates found.
          </div>
        )}
      </div>

      {/* Add Candidate Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#151820] p-7">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">Add New Candidate</h2>
                <p className="mt-1 text-sm text-gray-400">
                  Enter candidate information.
                </p>
              </div>

              <button onClick={() => setShowModal(false)}>
                <X size={21} className="text-gray-400" />
              </button>
            </div>

            <form onSubmit={addCandidate} className="space-y-4">
              {[
                { key: "name", label: "Full Name", placeholder: "John Doe" },
                { key: "email", label: "Email Address", placeholder: "john@gmail.com" },
                { key: "role", label: "Job Position", placeholder: "Frontend Developer" },
                { key: "experience", label: "Experience", placeholder: "2 Years" },
              ].map((field) => (
                <div key={field.key}>
                  <label className="mb-2 block text-sm text-gray-300">
                    {field.label}
                  </label>

                  <input
                    required
                    type={field.key === "email" ? "email" : "text"}
                    value={newCandidate[field.key as keyof typeof newCandidate]}
                    onChange={(e) =>
                      setNewCandidate(previous => ({
                        ...previous,
                        [field.key]: e.target.value,
                      }))
                    }
                    placeholder={field.placeholder}
                    className="w-full rounded-lg border border-white/10 bg-[#0B0D12] px-4 py-3 text-sm outline-none focus:border-violet-500"
                  />
                </div>
              ))}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-violet-600 py-3 font-medium hover:bg-violet-700"
              >
                <UserPlus size={18} />
                Add Candidate
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
