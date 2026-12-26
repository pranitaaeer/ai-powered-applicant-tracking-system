"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  BriefcaseBusiness,
  CalendarDays,
  Settings,
  Bot,
  Sparkles,
} from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Candidates", href: "/dashboard/candidates", icon: Users },
  { name: "Jobs", href: "/dashboard/jobs", icon: BriefcaseBusiness },
  { name: "Interviews", href: "/dashboard/interviews", icon: CalendarDays },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 border-r border-white/10 bg-[#111318] p-5 text-white">
      <div className="mb-10 flex items-center gap-3">
        <div className="rounded-xl bg-violet-600 p-2">
          <Bot size={24} />
        </div>
        <div>
          <h1 className="text-lg font-bold">HireAI</h1>
          <p className="text-xs text-gray-400">Recruitment platform</p>
        </div>
      </div>

      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
        Workspace
      </p>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${
                active
                  ? "bg-violet-600 text-white"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon size={19} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="mt-12 rounded-xl border border-violet-500/20 bg-violet-500/10 p-4">
        <Sparkles className="mb-3 text-violet-400" size={22} />
        <h3 className="text-sm font-semibold">AI Powered Hiring</h3>
        <p className="mt-2 text-xs text-gray-400">
          Find the best candidates with intelligent resume matching.
        </p>
      </div>
    </aside>
  );
}