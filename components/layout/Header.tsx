import { Bell, Search } from "lucide-react";

export default function Header() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-white/10 px-8">
      <div>
        <h2 className="text-xl font-semibold text-white">
          Dashboard Overview
        </h2>
        <p className="text-sm text-gray-400">
          Manage your recruitment activities.
        </p>
      </div>

      <div className="flex items-center gap-5">
        <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#111318] px-3 py-2">
          <Search size={17} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search candidates..."
            className="w-44 bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
          />
        </div>

        <Bell size={21} className="text-gray-400" />

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 font-semibold text-white">
          P
        </div>
      </div>
    </header>
  );
}