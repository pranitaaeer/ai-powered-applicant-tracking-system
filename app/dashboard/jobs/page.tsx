
"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  BriefcaseBusiness,
  MapPin,
  Users,
  CalendarDays,
  Pencil,
  Trash2,
  X,
  Clock,
  Filter,
} from "lucide-react";
import Link from "next/link";

type Job = {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  salary: string;
  applicants: number;
  status: "Active" | "Draft" | "Closed";
  deadline: string;
  description: string;
  skills: string[];
};

const initialJobs: Job[] = [
  {
    id: 1,
    title: "Frontend Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    salary: "₹4-6 LPA",
    applicants: 48,
    status: "Active",
    deadline: "2027-01-15",
    description: "Build responsive web applications using React and Next.js.",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: 2,
    title: "Full Stack Developer",
    department: "Engineering",
    location: "Mumbai",
    type: "Full-time",
    salary: "₹5-8 LPA",
    applicants: 36,
    status: "Active",
    deadline: "2027-01-20",
    description: "Develop scalable frontend and backend applications.",
    skills: ["React", "Node.js", "MongoDB", "Express"],
  },
  {
    id: 3,
    title: "UI/UX Designer",
    department: "Design",
    location: "Hybrid",
    type: "Contract",
    salary: "₹3-5 LPA",
    applicants: 22,
    status: "Draft",
    deadline: "2027-02-10",
    description: "Design user-friendly digital products.",
    skills: ["Figma", "UI Design", "Prototyping"],
  },
  {
    id: 4,
    title: "Backend Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    salary: "₹6-9 LPA",
    applicants: 51,
    status: "Closed",
    deadline: "2026-12-20",
    description: "Build APIs and scalable backend systems.",
    skills: ["Node.js", "PostgreSQL", "Redis"],
  },
];

const emptyForm = {
  title: "",
  department: "",
  location: "",
  type: "Full-time",
  salary: "",
  deadline: "",
  description: "",
  skills: "",
};

const statusStyles = {
  Active: "bg-emerald-500/10 text-emerald-400",
  Draft: "bg-yellow-500/10 text-yellow-400",
  Closed: "bg-red-500/10 text-red-400",
};

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.department.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || job.status === statusFilter;

      const matchesType =
        typeFilter === "All" || job.type === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [jobs, search, statusFilter, typeFilter]);

  const stats = [
    { label: "Total Jobs", value: jobs.length, icon: BriefcaseBusiness },
    {
      label: "Active Jobs",
      value: jobs.filter((j) => j.status === "Active").length,
      icon: Clock,
    },
    {
      label: "Total Applicants",
      value: jobs.reduce((sum, j) => sum + j.applicants, 0),
      icon: Users,
    },
    {
      label: "Draft Jobs",
      value: jobs.filter((j) => j.status === "Draft").length,
      icon: Pencil,
    },
  ];

  function openCreateModal() {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  }

  function openEditModal(job: Job) {
    setEditingId(job.id);
    setForm({
      title: job.title,
      department: job.department,
      location: job.location,
      type: job.type,
      salary: job.salary,
      deadline: job.deadline,
      description: job.description,
      skills: job.skills.join(", "),
    });
    setShowModal(true);
  }

  function saveJob(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const jobFields = {
      ...form,
      skills: form.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
    };

    if (editingId !== null) {
      setJobs((previous) =>
        previous.map((job) =>
          job.id === editingId
            ? { ...job, ...jobFields }
            : job
        )
      );
    } else {
      const newJob: Job = {
        id: Date.now(),
        ...jobFields,
        applicants: 0,
        status: "Draft",
      };

      setJobs((previous) => [newJob, ...previous]);
    }

    setShowModal(false);
    setForm(emptyForm);
    setEditingId(null);
  }

  function deleteJob(id: number) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (confirmed) {
      setJobs((previous) => previous.filter((job) => job.id !== id));
    }
  }

  function updateJobStatus(id: number, status: Job["status"]) {
    setJobs((previous) =>
      previous.map((job) =>
        job.id === id ? { ...job, status } : job
      )
    );
  }

  return (
    <div className="space-y-7 text-white">

      {/* Heading */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Job Management</h1>
          <p className="mt-2 text-sm text-gray-400">
            Create and manage your organization's job openings.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-3 text-sm hover:bg-violet-700"
        >
          <Plus size={18} />
          Create Job
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-4 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-xl border border-white/10 bg-[#111318] p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-400">{stat.label}</p>
                <Icon size={20} className="text-violet-400" />
              </div>

              <h2 className="mt-4 text-3xl font-bold">{stat.value}</h2>
            </div>
          );
        })}
      </div>

      {/* Search and Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#111318] p-4">

        <div className="flex items-center gap-3 rounded-lg border border-white/10 px-4 py-3">
          <Search size={18} className="text-gray-400" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search jobs..."
            className="w-60 bg-transparent text-sm outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Filter size={17} className="text-gray-400" />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-white/10 bg-[#181B23] px-3 py-3 text-sm"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Draft">Draft</option>
            <option value="Closed">Closed</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="rounded-lg border border-white/10 bg-[#181B23] px-3 py-3 text-sm"
          >
            <option value="All">All Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>
        </div>
      </div>

      {/* Jobs Grid */}
      <div className="grid grid-cols-2 gap-5">
        {filteredJobs.map((job) => (
          <div
            key={job.id}
            className="rounded-xl border border-white/10 bg-[#111318] p-6 transition hover:border-violet-500/40"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                <BriefcaseBusiness size={23} />
              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs ${statusStyles[job.status]}`}
              >
                {job.status}
              </span>
            </div>

            <h2 className="mt-5 text-lg font-semibold">{job.title}</h2>
            <p className="mt-1 text-sm text-gray-400">{job.department}</p>

            <div className="mt-5 flex flex-wrap gap-4 text-xs text-gray-400">
              <span className="flex items-center gap-1">
                <MapPin size={14} />
                {job.location}
              </span>

              <span className="flex items-center gap-1">
                <Clock size={14} />
                {job.type}
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5">
              <div>
                <p className="text-xs text-gray-500">Salary Range</p>
                <p className="mt-1 font-semibold">{job.salary || "Not specified"}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Applicants</p>
                <p className="mt-1 flex items-center gap-1 font-semibold">
                  <Users size={15} className="text-violet-400" />
                  {job.applicants}
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-2">
              <Link
                href={`/dashboard/jobs/${job.id}`}
                className="text-sm font-medium text-violet-400 hover:text-violet-300"
              >
                View Details →
              </Link>

              <div className="flex items-center gap-2">
                <select
                  value={job.status}
                  onChange={(e) =>
                    updateJobStatus(job.id, e.target.value as Job["status"])
                  }
                  className="max-w-24 rounded-lg border border-white/10 bg-[#181B23] px-2 py-2 text-xs"
                  aria-label={`Change ${job.title} status`}
                >
                  <option value="Active">Active</option>
                  <option value="Draft">Draft</option>
                  <option value="Closed">Closed</option>
                </select>

                <button
                  onClick={() => openEditModal(job)}
                  className="rounded-lg border border-white/10 p-2 text-gray-400 hover:text-white"
                  aria-label="Edit job"
                >
                  <Pencil size={16} />
                </button>

                <button
                  onClick={() => deleteJob(job.id)}
                  className="rounded-lg border border-white/10 p-2 text-red-400 hover:bg-red-500/10"
                  aria-label="Delete job"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <div className="rounded-xl border border-white/10 bg-[#111318] p-12 text-center text-gray-400">
          No jobs found.
        </div>
      )}

      {/* Create / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4">
          <div className="my-auto w-full max-w-xl rounded-2xl border border-white/10 bg-[#151820] p-7">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">
                  {editingId !== null ? "Edit Job" : "Create New Job"}
                </h2>
                <p className="mt-1 text-sm text-gray-400">
                  Fill in the job posting information.
                </p>
              </div>

              <button onClick={() => setShowModal(false)}>
                <X size={21} className="text-gray-400" />
              </button>
            </div>

            <form onSubmit={saveJob} className="space-y-4">

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Job Title
                </label>
                <input
                  required
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                  placeholder="Frontend Developer"
                  className="w-full rounded-lg border border-white/10 bg-[#0B0D12] p-3 text-sm outline-none focus:border-violet-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Department
                  </label>
                  <input
                    required
                    value={form.department}
                    onChange={(e) =>
                      setForm({ ...form, department: e.target.value })
                    }
                    placeholder="Engineering"
                    className="w-full rounded-lg border border-white/10 bg-[#0B0D12] p-3 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Location
                  </label>
                  <input
                    required
                    value={form.location}
                    onChange={(e) =>
                      setForm({ ...form, location: e.target.value })
                    }
                    placeholder="Remote"
                    className="w-full rounded-lg border border-white/10 bg-[#0B0D12] p-3 text-sm outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Job Type
                  </label>
                  <select
                    value={form.type}
                    onChange={(e) =>
                      setForm({ ...form, type: e.target.value })
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#0B0D12] p-3 text-sm"
                  >
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Contract</option>
                    <option>Internship</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Salary Range
                  </label>
                  <input
                    value={form.salary}
                    onChange={(e) =>
                      setForm({ ...form, salary: e.target.value })
                    }
                    placeholder="4-6 LPA"
                    className="w-full rounded-lg border border-white/10 bg-[#0B0D12] p-3 text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Application Deadline
                </label>
                <input
                  required
                  type="date"
                  min={new Date().toLocaleDateString("en-CA")}
                  value={form.deadline}
                  onChange={(e) =>
                    setForm({ ...form, deadline: e.target.value })
                  }
                  className="w-full rounded-lg border border-white/10 bg-[#0B0D12] p-3 text-sm text-white"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Required Skills (comma separated)
                </label>
                <input
                  value={form.skills}
                  onChange={(e) =>
                    setForm({ ...form, skills: e.target.value })
                  }
                  placeholder="React, Next.js, TypeScript"
                  className="w-full rounded-lg border border-white/10 bg-[#0B0D12] p-3 text-sm outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Job Description
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Describe the responsibilities and requirements..."
                  className="w-full resize-none rounded-lg border border-white/10 bg-[#0B0D12] p-3 text-sm outline-none focus:border-violet-500"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-violet-600 py-3 text-sm font-semibold hover:bg-violet-700"
              >
                {editingId !== null ? "Save Changes" : "Create Job"}
              </button>

            </form>
          </div>
        </div>
      )}
    </div>
  );
}
