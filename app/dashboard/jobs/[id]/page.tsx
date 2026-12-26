
"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  BriefcaseBusiness,
  MapPin,
  Clock,
  Users,
  CalendarDays,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    salary: "₹4-6 LPA",
    applicants: 48,
    status: "Active",
    deadline: "January 15, 2027",
    description:
      "We are looking for a passionate Frontend Developer to build modern, responsive and accessible web applications. The ideal candidate should have experience with React, Next.js and TypeScript.",
    responsibilities: [
      "Build responsive user interfaces.",
      "Develop reusable React components.",
      "Optimize application performance.",
      "Collaborate with backend developers.",
    ],
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "JavaScript"],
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
    deadline: "January 20, 2027",
    description:
      "We are looking for a Full Stack Developer to develop and maintain scalable web applications.",
    responsibilities: [
      "Develop frontend and backend features.",
      "Design REST APIs.",
      "Manage database operations.",
      "Write maintainable code.",
    ],
    skills: ["React", "Node.js", "MongoDB", "Express", "TypeScript"],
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
    deadline: "February 10, 2027",
    description: "Design user-friendly digital products and experiences.",
    responsibilities: [
      "Create wireframes.",
      "Design user interfaces.",
      "Build interactive prototypes.",
    ],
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
    deadline: "December 20, 2026",
    description: "Build APIs and scalable backend systems.",
    responsibilities: [
      "Build backend services.",
      "Design database schemas.",
      "Improve API performance.",
    ],
    skills: ["Node.js", "PostgreSQL", "Redis"],
  },
];

export default function JobDetailsPage() {
  const params = useParams<{ id: string }>();

  const job = jobs.find((item) => item.id === Number(params.id));

  if (!job) {
    return (
      <div className="p-10 text-center text-white">
        <h1 className="text-2xl font-bold">Job Not Found</h1>
        <Link
          href="/dashboard/jobs"
          className="mt-4 inline-block text-violet-400"
        >
          Back to Jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-7 text-white">

      <Link
        href="/dashboard/jobs"
        className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white"
      >
        <ArrowLeft size={17} />
        Back to Jobs
      </Link>

      {/* Job Header */}
      <section className="rounded-xl border border-white/10 bg-[#111318] p-7">
        <div className="flex items-start justify-between">
          <div className="flex gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
              <BriefcaseBusiness size={27} />
            </div>

            <div>
              <h1 className="text-2xl font-bold">{job.title}</h1>
              <p className="mt-2 text-sm text-gray-400">
                {job.department}
              </p>
            </div>
          </div>

          <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-xs text-emerald-400">
            {job.status}
          </span>
        </div>

        <div className="mt-7 flex flex-wrap gap-6 border-t border-white/10 pt-6 text-sm text-gray-400">
          <span className="flex items-center gap-2">
            <MapPin size={17} /> {job.location}
          </span>
          <span className="flex items-center gap-2">
            <Clock size={17} /> {job.type}
          </span>
          <span className="flex items-center gap-2">
            <Users size={17} /> {job.applicants} Applicants
          </span>
          <span className="flex items-center gap-2">
            <CalendarDays size={17} /> {job.deadline}
          </span>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-3 gap-5">
        <div className="rounded-xl border border-white/10 bg-[#111318] p-5">
          <p className="text-sm text-gray-400">Applicants</p>
          <h2 className="mt-3 text-3xl font-bold">{job.applicants}</h2>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#111318] p-5">
          <p className="text-sm text-gray-400">Employment Type</p>
          <h2 className="mt-3 text-xl font-bold">{job.type}</h2>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#111318] p-5">
          <p className="text-sm text-gray-400">Salary Range</p>
          <h2 className="mt-3 text-xl font-bold">{job.salary}</h2>
        </div>
      </section>

      <div className="grid grid-cols-3 gap-5">

        {/* Job Description */}
        <div className="col-span-2 space-y-5">

          <section className="rounded-xl border border-white/10 bg-[#111318] p-6">
            <h2 className="mb-4 text-lg font-semibold">
              Job Description
            </h2>

            <p className="text-sm leading-7 text-gray-400">
              {job.description}
            </p>

            <h3 className="mb-4 mt-7 font-semibold">
              Responsibilities
            </h3>

            <div className="space-y-3">
              {job.responsibilities.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={17}
                    className="mt-0.5 shrink-0 text-violet-400"
                  />
                  <p className="text-sm text-gray-400">{item}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-white/10 bg-[#111318] p-6">
            <h2 className="mb-5 font-semibold">Required Skills</h2>

            <div className="flex flex-wrap gap-3">
              {job.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg bg-violet-500/10 px-4 py-2 text-sm text-violet-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

        </div>

        {/* Right Sidebar */}
        <div className="space-y-5">

          <section className="rounded-xl border border-white/10 bg-[#111318] p-6">
            <h2 className="mb-5 font-semibold">Job Information</h2>

            <div className="space-y-5 text-sm">
              <div>
                <p className="text-xs text-gray-500">Department</p>
                <p className="mt-1">{job.department}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Location</p>
                <p className="mt-1">{job.location}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Application Deadline</p>
                <p className="mt-1">{job.deadline}</p>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-violet-500/20 bg-violet-500/5 p-6">
            <Sparkles className="mb-3 text-violet-400" size={23} />

            <h2 className="font-semibold">AI Candidate Matching</h2>

            <p className="mt-2 text-xs leading-6 text-gray-400">
              AI will analyze applicant resumes against this job description
              and recommend suitable candidates.
            </p>

            <p className="mt-4 text-xs text-violet-300">
              AI integration coming soon.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
