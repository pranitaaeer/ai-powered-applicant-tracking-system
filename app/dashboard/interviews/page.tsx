
"use client";

import { useMemo, useState } from "react";
import {
  CalendarDays,
  Clock,
  Users,
  Plus,
  Search,
  X,
  Trash2,
  Video,
  MapPin,
} from "lucide-react";

type Interview = {
  id: number;
  candidate: string;
  role: string;
  interviewer: string;
  date: string;
  time: string;
  mode: string;
  status: "Scheduled" | "Completed" | "Cancelled";
};

const initialInterviews: Interview[] = [
  {
    id: 1,
    candidate: "Rahul Sharma",
    role: "Frontend Developer",
    interviewer: "Raj Mehta",
    date: "2026-12-28",
    time: "10:00",
    mode: "Video Call",
    status: "Scheduled",
  },
  {
    id: 2,
    candidate: "Ananya Patel",
    role: "Full Stack Developer",
    interviewer: "Priya Shah",
    date: "2026-12-29",
    time: "11:30",
    mode: "In Person",
    status: "Scheduled",
  },
  {
    id: 3,
    candidate: "Arjun Mehta",
    role: "Backend Developer",
    interviewer: "Amit Verma",
    date: "2026-12-24",
    time: "14:00",
    mode: "Video Call",
    status: "Completed",
  },
];

const emptyForm = {
  candidate: "",
  role: "",
  interviewer: "",
  date: "",
  time: "",
  mode: "Video Call",
};

const statusStyles = {
  Scheduled: "bg-blue-500/10 text-blue-400",
  Completed: "bg-emerald-500/10 text-emerald-400",
  Cancelled: "bg-red-500/10 text-red-400",
};

export default function InterviewsPage() {
  const [interviews, setInterviews] = useState(initialInterviews);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const filteredInterviews = useMemo(() => {
    return interviews.filter((item) => {
      const matchesSearch =
        item.candidate.toLowerCase().includes(search.toLowerCase()) ||
        item.role.toLowerCase().includes(search.toLowerCase()) ||
        item.interviewer.toLowerCase().includes(search.toLowerCase());

      const matchesStatus = filter === "All" || item.status === filter;

      return matchesSearch && matchesStatus;
    });
  }, [interviews, search, filter]);

  const stats = [
    {
      label: "Total Interviews",
      value: interviews.length,
      icon: CalendarDays,
    },
    {
      label: "Scheduled",
      value: interviews.filter((i) => i.status === "Scheduled").length,
      icon: Clock,
    },
    {
      label: "Completed",
      value: interviews.filter((i) => i.status === "Completed").length,
      icon: Users,
    },
  ];

  function scheduleInterview(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newInterview: Interview = {
      id: Date.now(),
      ...form,
      status: "Scheduled",
    };

    setInterviews((previous) => [...previous, newInterview]);
    setForm(emptyForm);
    setShowModal(false);
  }

  function updateStatus(id: number, status: Interview["status"]) {
    setInterviews((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  }

  function deleteInterview(id: number) {
    if (window.confirm("Delete this interview?")) {
      setInterviews((previous) => previous.filter((i) => i.id !== id));
    }
  }

  return (
    <div className="space-y-7 text-white">

      {/* Heading */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Interview Management</h1>
          <p className="mt-2 text-sm text-gray-400">
            Schedule and manage candidate interviews.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-3 text-sm hover:bg-violet-700"
        >
          <Plus size={18} />
          Schedule Interview
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-xl border border-white/10 bg-[#111318] p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-400">{stat.label}</p>
                <Icon size={21} className="text-violet-400" />
              </div>
              <h2 className="mt-4 text-3xl font-bold">{stat.value}</h2>
            </div>
          );
        })}
      </div>

      {/* Search and Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#111318] p-4">
        <div className="flex items-center gap-3 rounded-lg border border-white/10 px-4 py-3">
          <Search size={18} className="text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search interviews..."
            className="w-64 bg-transparent text-sm outline-none"
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-lg border border-white/10 bg-[#181B23] px-4 py-3 text-sm"
        >
          <option value="All">All Status</option>
          <option value="Scheduled">Scheduled</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {/* Interview Cards */}
      <div className="space-y-4">
        {filteredInterviews.map((interview) => (
          <div
            key={interview.id}
            className="rounded-xl border border-white/10 bg-[#111318] p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">
                  {interview.candidate}
                </h2>
                <p className="mt-1 text-sm text-gray-400">
                  {interview.role}
                </p>
              </div>

              <span
                className={`rounded-full px-3 py-2 text-xs ${statusStyles[interview.status]}`}
              >
                {interview.status}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-5 text-sm text-gray-400 md:grid-cols-4">
              <div className="flex items-center gap-2">
                <CalendarDays size={17} className="text-violet-400" />
                {interview.date}
              </div>

              <div className="flex items-center gap-2">
                <Clock size={17} className="text-violet-400" />
                {interview.time}
              </div>

              <div className="flex items-center gap-2">
                <Users size={17} className="text-violet-400" />
                {interview.interviewer}
              </div>

              <div className="flex items-center gap-2">
                {interview.mode === "Video Call" ? (
                  <Video size={17} className="text-violet-400" />
                ) : (
                  <MapPin size={17} className="text-violet-400" />
                )}
                {interview.mode}
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-white/10 pt-5">
              <select
                value={interview.status}
                onChange={(e) =>
                  updateStatus(
                    interview.id,
                    e.target.value as Interview["status"]
                  )
                }
                className="rounded-lg border border-white/10 bg-[#181B23] px-3 py-2 text-xs"
                aria-label={`Change status for ${interview.candidate}`}
              >
                <option value="Scheduled">Scheduled</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>

              <button
                onClick={() => deleteInterview(interview.id)}
                className="rounded-lg border border-white/10 p-2 text-red-400 hover:bg-red-500/10"
                aria-label="Delete interview"
              >
                <Trash2 size={17} />
              </button>
            </div>
          </div>
        ))}

        {filteredInterviews.length === 0 && (
          <div className="rounded-xl border border-white/10 bg-[#111318] p-12 text-center text-gray-400">
            No interviews found.
          </div>
        )}
      </div>

      {/* Schedule Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4">
          <div className="my-auto w-full max-w-lg rounded-2xl border border-white/10 bg-[#151820] p-7">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold">Schedule Interview</h2>
              <button onClick={() => setShowModal(false)}>
                <X size={21} />
              </button>
            </div>

            <form onSubmit={scheduleInterview} className="space-y-4">
              {[
                { key: "candidate", label: "Candidate Name", placeholder: "Enter candidate name" },
                { key: "role", label: "Job Position", placeholder: "Frontend Developer" },
                { key: "interviewer", label: "Interviewer", placeholder: "Enter interviewer name" },
              ].map((field) => (
                <div key={field.key}>
                  <label className="mb-2 block text-sm text-gray-300">
                    {field.label}
                  </label>
                  <input
                    required
                    value={form[field.key as keyof typeof form]}
                    onChange={(e) =>
                      setForm({ ...form, [field.key]: e.target.value })
                    }
                    placeholder={field.placeholder}
                    className="w-full rounded-lg border border-white/10 bg-[#0B0D12] p-3 text-sm outline-none focus:border-violet-500"
                  />
                </div>
              ))}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-sm text-gray-300">Date</label>
                  <input
                    required
                    type="date"
                    min={new Date().toLocaleDateString("en-CA")}
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full rounded-lg border border-white/10 bg-[#0B0D12] p-3 text-sm text-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">Time</label>
                  <input
                    required
                    type="time"
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full rounded-lg border border-white/10 bg-[#0B0D12] p-3 text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Interview Mode
                </label>
                <select
                  value={form.mode}
                  onChange={(e) => setForm({ ...form, mode: e.target.value })}
                  className="w-full rounded-lg border border-white/10 bg-[#0B0D12] p-3 text-sm"
                >
                  <option>Video Call</option>
                  <option>In Person</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={
                  !form.candidate ||
                  !form.role ||
                  !form.interviewer ||
                  !form.date ||
                  !form.time ||
                  new Date(`${form.date}T${form.time}`) <= new Date()
                }
                className="w-full rounded-lg bg-violet-600 py-3 text-sm font-semibold hover:bg-violet-700 disabled:opacity-40"
              >
                Confirm Interview
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
