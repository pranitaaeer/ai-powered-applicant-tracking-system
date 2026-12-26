import {
  Users,
  BriefcaseBusiness,
  CalendarCheck,
  UserCheck,
  ArrowUpRight,
} from "lucide-react";

const stats = [
  {
    title: "Total Candidates",
    value: "1,284",
    change: "+12.5%",
    icon: Users,
  },
  {
    title: "Active Jobs",
    value: "24",
    change: "+4.2%",
    icon: BriefcaseBusiness,
  },
  {
    title: "Interviews",
    value: "56",
    change: "+8.1%",
    icon: CalendarCheck,
  },
  {
    title: "Selected",
    value: "18",
    change: "+6.4%",
    icon: UserCheck,
  },
];

const candidates = [
  {
    name: "Rahul Sharma",
    role: "Frontend Developer",
    score: 96,
    status: "Interview",
  },
  {
    name: "Ananya Patel",
    role: "Full Stack Developer",
    score: 92,
    status: "Selected",
  },
  {
    name: "Arjun Mehta",
    role: "Backend Developer",
    score: 88,
    status: "Applied",
  },
  {
    name: "Sneha Desai",
    role: "UI/UX Designer",
    score: 74,
    status: "Rejected",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8 text-white">
      <section>
        <h1 className="text-2xl font-bold">Welcome back, Recruiter!</h1>
        <p className="mt-2 text-sm text-gray-400">
          Here is what's happening with your hiring process.
        </p>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-4 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-white/10 bg-[#111318] p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-400">{stat.title}</p>
                <Icon size={21} className="text-violet-400" />
              </div>

              <h2 className="mt-5 text-3xl font-bold">
                {stat.value}
              </h2>

              <p className="mt-2 text-xs text-emerald-400">
                {stat.change} from last month
              </p>
            </div>
          );
        })}
      </section>

      {/* Recent Candidates */}
      <section className="rounded-xl border border-white/10 bg-[#111318] p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Recent Candidates</h2>
            <p className="mt-1 text-sm text-gray-400">
              Latest applicant activity
            </p>
          </div>

          <button className="text-sm text-violet-400">
            View all <ArrowUpRight size={15} className="inline" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-white/10 text-gray-400">
              <tr>
                <th className="pb-4">Candidate</th>
                <th className="pb-4">Position</th>
                <th className="pb-4">AI Score</th>
                <th className="pb-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {candidates.map((candidate) => (
                <tr
                  key={candidate.name}
                  className="border-b border-white/5"
                >
                  <td className="py-5 font-medium">
                    {candidate.name}
                  </td>

                  <td className="py-5 text-gray-400">
                    {candidate.role}
                  </td>

                  <td className="py-5">
                    <span className="font-semibold text-violet-400">
                      {candidate.score}%
                    </span>
                  </td>

                  <td className="py-5">
                    <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-gray-300">
                      {candidate.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}