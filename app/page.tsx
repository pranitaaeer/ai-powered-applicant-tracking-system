
import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  BriefcaseBusiness,
  CheckCircle2,
  Users,
  CalendarDays,
  Sparkles,
  ShieldCheck,
  ChartNoAxesCombined,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "AI Resume Matching",
    description:
      "Compare candidate resumes with job descriptions using intelligent similarity scoring.",
  },
  {
    icon: Users,
    title: "Candidate Management",
    description:
      "Manage applicant profiles, track application stages and organize hiring pipelines.",
  },
  {
    icon: CalendarDays,
    title: "Interview Scheduling",
    description:
      "Organize interviews, manage schedules and collect interviewer feedback.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Hiring Analytics",
    description:
      "Monitor recruitment performance and understand your hiring pipeline.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0B0D12] text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between border-b border-white/10 px-8 py-5 lg:px-16">
        <Link href="/" className="flex items-center gap-3">
          <div className="rounded-xl bg-violet-600 p-2">
            <BrainCircuit size={23} />
          </div>
          <span className="text-xl font-bold">HireAI</span>
        </Link>

        <div className="hidden items-center gap-8 text-sm text-gray-400 md:flex">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#about" className="hover:text-white">About</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>

        <Link
          href="/dashboard"
          className="rounded-lg bg-violet-600 px-5 py-3 text-sm font-semibold hover:bg-violet-700"
        >
          Open Dashboard
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative px-8 py-24 text-center lg:px-16 lg:py-32">
        <div className="absolute left-1/2 top-20 z-0 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-600/10 blur-[120px]" />

        <div className="relative mx-auto max-w-4xl">
          <div className="mx-auto mb-7 flex w-fit items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-xs text-violet-300">
            <Sparkles size={15} />
            Intelligent Recruitment Platform
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Hire Smarter.
            <span className="block text-violet-400">
              Find Better Talent.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            Simplify your recruitment process with AI-powered resume
            matching, candidate management and intelligent hiring analytics.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 rounded-lg bg-violet-600 px-6 py-4 text-sm font-semibold hover:bg-violet-700"
            >
              Get Started
              <ArrowRight size={18} />
            </Link>

            <a
              href="#features"
              className="rounded-lg border border-white/10 px-6 py-4 text-sm font-semibold hover:bg-white/5"
            >
              Explore Features
            </a>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-4 text-left md:grid-cols-3">
            {[
              "AI-powered matching",
              "Centralized candidate data",
              "Recruitment analytics",
            ].map((item) => (
              <p key={item} className="flex items-center gap-2 text-xs text-gray-400 md:text-sm">
                <CheckCircle2 size={16} className="shrink-0 text-violet-400" />
                {item}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="mx-auto max-w-6xl px-8 pb-24">
        <div className="rounded-2xl border border-white/10 bg-[#111318] p-5 shadow-2xl shadow-violet-950/20 md:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500">HIRING OVERVIEW</p>
              <h2 className="mt-2 text-xl font-bold">Recruitment Dashboard</h2>
            </div>
            <div className="rounded-lg bg-violet-500/10 p-3 text-violet-400">
              <ChartNoAxesCombined size={22} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { label: "Candidates", value: "1,284" },
              { label: "Active Jobs", value: "24" },
              { label: "Interviews", value: "56" },
              { label: "Selected", value: "18" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-white/10 bg-[#0B0D12] p-5">
                <p className="text-xs text-gray-500">{item.label}</p>
                <p className="mt-3 text-2xl font-bold">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-white/10 bg-[#0B0D12] p-5">
            <div className="flex items-center justify-between">
              <p className="font-semibold">AI Candidate Matching</p>
              <span className="text-xs text-violet-400">Preview</span>
            </div>
            {[
              { name: "Rahul Sharma", score: 96 },
              { name: "Ananya Patel", score: 92 },
              { name: "Arjun Mehta", score: 88 },
            ].map((item) => (
              <div key={item.name} className="mt-5 flex items-center gap-4">
                <span className="flex-1 text-sm text-gray-300">{item.name}</span>
                <div className="h-2 w-1/3 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-violet-500"
                    style={{ width: `${item.score}%` }}
                  />
                </div>
                <span className="text-sm font-semibold text-violet-400">
                  {item.score}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-white/10 px-8 py-24 lg:px-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-sm font-semibold text-violet-400">OUR FEATURES</p>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Everything You Need to Hire Better
            </h2>
            <p className="mt-4 text-sm leading-7 text-gray-400">
              One platform to organize, evaluate and manage your entire recruitment workflow.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="rounded-xl border border-white/10 bg-[#111318] p-7 transition hover:border-violet-500/40">
                  <div className="mb-5 w-fit rounded-xl bg-violet-500/10 p-3 text-violet-400">
                    <Icon size={25} />
                  </div>
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-8 py-20 text-center">
        <ShieldCheck size={35} className="mx-auto text-violet-400" />
        <h2 className="mt-5 text-3xl font-bold">
          A Smarter Recruitment Workflow
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-400">
          HireAI brings job management, applicant tracking, interview
          coordination and AI-assisted candidate evaluation together.
        </p>
      </section>

      {/* CTA */}
      <section id="contact" className="px-8 pb-24">
        <div className="mx-auto max-w-5xl rounded-2xl border border-violet-500/20 bg-violet-500/5 px-8 py-14 text-center">
          <BriefcaseBusiness className="mx-auto text-violet-400" size={35} />
          <h2 className="mt-5 text-3xl font-bold">Ready to Simplify Hiring?</h2>
          <p className="mt-4 text-sm text-gray-400">
            Explore your recruitment workspace.
          </p>
          <Link
            href="/dashboard"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-violet-600 px-6 py-3 font-semibold hover:bg-violet-700"
          >
            Open Dashboard <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/10 px-8 py-7 text-center text-xs text-gray-500">
        © 2026 HireAI. Intelligent Applicant Tracking System.
      </footer>
    </main>
  );
}
