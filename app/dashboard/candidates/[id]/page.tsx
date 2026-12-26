
"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Download,
  Upload,
  FileText,
  BrainCircuit,
  CalendarDays,
  CheckCircle2,
  Clock,
  X,
} from "lucide-react";
import Link from "next/link";

const candidateData = {
  "1": {
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    phone: "+91 9876543210",
    location: "Mumbai, India",
    role: "Frontend Developer",
    experience: "3 Years",
    score: 96,
    status: "Interview",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "JavaScript", "Redux"],
    strengths: ["React development", "Frontend architecture", "TypeScript"],
    improvements: ["Testing", "Performance optimization"],
  },
  "2": {
    name: "Ananya Patel",
    email: "ananya@gmail.com",
    phone: "+91 9876543211",
    location: "Pune, India",
    role: "Full Stack Developer",
    experience: "2 Years",
    score: 92,
    status: "Selected",
    skills: ["React", "Node.js", "MongoDB", "Express", "TypeScript", "REST APIs"],
    strengths: ["Full stack development", "Database design", "API development"],
    improvements: ["Cloud deployment", "System design"],
  },
  "3": {
    name: "Arjun Mehta",
    email: "arjun@gmail.com",
    phone: "+91 9876543212",
    location: "Delhi, India",
    role: "Backend Developer",
    experience: "1 Year",
    score: 88,
    status: "Applied",
    skills: ["Node.js", "Python", "PostgreSQL", "Express", "Redis"],
    strengths: ["Backend development", "Database management"],
    improvements: ["System design", "Testing"],
  },
};

export default function CandidateProfilePage() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const candidate = candidateData[id as keyof typeof candidateData];

  const [resume, setResume] = useState<File | null>(null);
  const [showInterview, setShowInterview] = useState(false);
  const [interviewDate, setInterviewDate] = useState("");

  if (!candidate) {
    return (
      <div className="p-10 text-center text-white">
        <h1 className="text-2xl font-bold">Candidate Not Found</h1>
        <Link
          href="/dashboard/candidates"
          className="mt-4 inline-block text-violet-400"
        >
          Back to Candidates
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-7 text-white">

      {/* Back Navigation */}
      <Link
        href="/dashboard/candidates"
        className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white"
      >
        <ArrowLeft size={17} />
        Back to Candidates
      </Link>

      {/* Profile Header */}
      <section className="flex items-center justify-between rounded-xl border border-white/10 bg-[#111318] p-6">
        <div className="flex items-center gap-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-violet-600/20 text-2xl font-bold text-violet-400">
            {candidate.name.charAt(0)}
          </div>

          <div>
            <h1 className="text-2xl font-bold">{candidate.name}</h1>
            <p className="mt-1 text-sm text-gray-400">{candidate.role}</p>

            <div className="mt-3 flex flex-wrap gap-4 text-xs text-gray-400">
              <span className="flex items-center gap-1">
                <Mail size={14} /> {candidate.email}
              </span>
              <span className="flex items-center gap-1">
                <MapPin size={14} /> {candidate.location}
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={() => setShowInterview(true)}
          className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-3 text-sm hover:bg-violet-700"
        >
          <CalendarDays size={17} />
          Schedule Interview
        </button>
      </section>

      {/* Information Cards */}
      <section className="grid grid-cols-3 gap-5">
        <div className="rounded-xl border border-white/10 bg-[#111318] p-5">
          <p className="text-sm text-gray-400">Experience</p>
          <h2 className="mt-3 text-2xl font-bold">{candidate.experience}</h2>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#111318] p-5">
          <p className="text-sm text-gray-400">Application Status</p>
          <h2 className="mt-3 text-xl font-bold text-yellow-400">
            {candidate.status}
          </h2>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#111318] p-5">
          <p className="text-sm text-gray-400">AI Match Score</p>
          <h2 className="mt-3 text-2xl font-bold text-violet-400">
            {candidate.score}%
          </h2>
        </div>
      </section>

      <div className="grid grid-cols-3 gap-5">

        {/* Left Section */}
        <div className="col-span-2 space-y-5">

          {/* AI Match Analysis */}
          <section className="rounded-xl border border-white/10 bg-[#111318] p-6">
            <div className="mb-6 flex items-center gap-3">
              <BrainCircuit className="text-violet-400" size={24} />
              <div>
                <h2 className="font-semibold">AI Match Analysis</h2>
                <p className="text-xs text-gray-400">
                  Resume and job description compatibility
                </p>
              </div>
            </div>

            <div className="mb-6 flex items-center gap-5">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border-8 border-violet-500/70">
                <span className="text-2xl font-bold">
                  {candidate.score}%
                </span>
              </div>

              <div>
                <h3 className="text-lg font-semibold">
                  Strong Candidate Match
                </h3>
                <p className="mt-2 text-sm text-gray-400">
                  This candidate has a strong profile match based on the
                  currently recorded skills.
                </p>
              </div>
            </div>

            <h3 className="mb-3 text-sm font-semibold">Matching Skills</h3>

            <div className="flex flex-wrap gap-2">
              {candidate.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg bg-violet-500/10 px-3 py-2 text-xs text-violet-300"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-5">
              <div>
                <h3 className="mb-3 text-sm font-semibold text-emerald-400">
                  <CheckCircle2 size={15} className="mr-1 inline" />
                  Strengths
                </h3>

                {candidate.strengths.map((item) => (
                  <p key={item} className="mb-2 text-sm text-gray-400">
                    • {item}
                  </p>
                ))}
              </div>

              <div>
                <h3 className="mb-3 text-sm font-semibold text-yellow-400">
                  Areas to Explore
                </h3>

                {candidate.improvements.map((item) => (
                  <p key={item} className="mb-2 text-sm text-gray-400">
                    • {item}
                  </p>
                ))}
              </div>
            </div>
          </section>

          {/* Resume Upload */}
          <section className="rounded-xl border border-white/10 bg-[#111318] p-6">
            <h2 className="mb-5 font-semibold">Resume Management</h2>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/20 p-8 hover:border-violet-500">
              <Upload className="mb-3 text-violet-400" size={28} />

              <p className="text-sm font-medium">
                Upload Candidate Resume
              </p>

              <p className="mt-2 text-xs text-gray-500">
                PDF files only (maximum 5 MB)
              </p>

              <input
                type="file"
                accept=".pdf,application/pdf"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];

                  if (!file) return;

                  if (file.type !== "application/pdf") {
                    alert("Please upload a PDF file.");
                    e.target.value = "";
                    return;
                  }

                  if (file.size > 5 * 1024 * 1024) {
                    alert("File size must be under 5 MB.");
                    e.target.value = "";
                    return;
                  }

                  setResume(file);
                }}
              />
            </label>

            {resume && (
              <div className="mt-4 flex items-center justify-between rounded-lg bg-white/5 p-4">
                <div className="flex items-center gap-3">
                  <FileText className="text-violet-400" />
                  <div>
                    <p className="text-sm">{resume.name}</p>
                    <p className="text-xs text-gray-500">
                      {(resume.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setResume(null)}
                  className="text-red-400"
                >
                  <X size={18} />
                </button>
              </div>
            )}
          </section>
        </div>

        {/* Right Section */}
        <div className="space-y-5">

          <section className="rounded-xl border border-white/10 bg-[#111318] p-6">
            <h2 className="mb-5 font-semibold">Contact Information</h2>

            <div className="space-y-5 text-sm">
              <div>
                <p className="mb-1 text-xs text-gray-500">Email</p>
                <p className="break-all">{candidate.email}</p>
              </div>

              <div>
                <p className="mb-1 text-xs text-gray-500">Phone</p>
                <p>{candidate.phone}</p>
              </div>

              <div>
                <p className="mb-1 text-xs text-gray-500">Location</p>
                <p>{candidate.location}</p>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-white/10 bg-[#111318] p-6">
            <h2 className="mb-5 font-semibold">Application Timeline</h2>

            <div className="space-y-6">
              <div className="flex gap-3">
                <CheckCircle2 className="shrink-0 text-emerald-400" size={19} />
                <div>
                  <p className="text-sm">Application Received</p>
                  <p className="text-xs text-gray-500">December 20, 2026</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Clock className="shrink-0 text-yellow-400" size={19} />
                <div>
                  <p className="text-sm">Interview Stage</p>
                  <p className="text-xs text-gray-500">Awaiting interview</p>
                </div>
              </div>
            </div>
          </section>

        </div>
      </div>

      {/* Interview Modal */}
      {showInterview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-white/10 bg-[#151820] p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Schedule Interview</h2>
              <button onClick={() => setShowInterview(false)}>
                <X size={20} />
              </button>
            </div>

            <label className="mb-2 block text-sm text-gray-400">
              Interview Date & Time
            </label>

            <input
              type="datetime-local"
              value={interviewDate}
              onChange={(e) => setInterviewDate(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#0B0D12] p-3 text-white"
            />

            <button
              disabled={!interviewDate || new Date(interviewDate) <= new Date()}
              onClick={() => {
                alert(
                  `Interview scheduled for ${new Date(interviewDate).toLocaleString()}`
                );
                setShowInterview(false);
                setInterviewDate("");
              }}
              className="mt-5 w-full rounded-lg bg-violet-600 py-3 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40"
            >
              Confirm Interview
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
