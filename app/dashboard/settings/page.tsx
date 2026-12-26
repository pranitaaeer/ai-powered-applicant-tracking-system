
"use client";

import { useState } from "react";
import {
  User,
  Building2,
  Bell,
  Shield,
  Save,
  Camera,
  Mail,
  Lock,
  Globe,
} from "lucide-react";

type Tab = "Profile" | "Company" | "Notifications" | "Security";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("Profile");
  const [saved, setSaved] = useState(false);

  const [profile, setProfile] = useState({
    name: "Pranita Aeer",
    email: "recruiter@hireai.com",
    phone: "",
    role: "Recruiter",
    location: "India",
  });

  const [company, setCompany] = useState({
    name: "HireAI Technologies",
    website: "",
    industry: "Information Technology",
    size: "1-10 Employees",
    description: "",
  });

  const [notifications, setNotifications] = useState({
    newApplications: true,
    interviewReminders: true,
    candidateUpdates: true,
    weeklyReports: false,
    marketingEmails: false,
  });

  const [security, setSecurity] = useState({
    twoFactor: false,
    loginAlerts: true,
  });

  const tabs = [
    { name: "Profile" as Tab, icon: User },
    { name: "Company" as Tab, icon: Building2 },
    { name: "Notifications" as Tab, icon: Bell },
    { name: "Security" as Tab, icon: Shield },
  ];

  function saveSettings() {
    // Demo only: API persistence will be added later.
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  function updateNotification(
    key: keyof typeof notifications,
    value: boolean
  ) {
    setNotifications((previous) => ({
      ...previous,
      [key]: value,
    }));
  }

  function updateSecurity(
    key: keyof typeof security,
    value: boolean
  ) {
    setSecurity((previous) => ({
      ...previous,
      [key]: value,
    }));
  }

  return (
    <div className="space-y-7 text-white">

      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="mt-2 text-sm text-gray-400">
          Manage your account, company and application preferences.
        </p>
      </div>

      <div className="grid grid-cols-4 gap-6">

        {/* Settings Sidebar */}
        <aside className="col-span-1 h-fit rounded-xl border border-white/10 bg-[#111318] p-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.name;

            return (
              <button
                key={tab.name}
                onClick={() => setActiveTab(tab.name)}
                className={`mb-2 flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm transition ${
                  active
                    ? "bg-violet-600 text-white"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon size={18} />
                {tab.name}
              </button>
            );
          })}
        </aside>

        {/* Settings Content */}
        <section className="col-span-3 rounded-xl border border-white/10 bg-[#111318] p-7">

          {/* Profile */}
          {activeTab === "Profile" && (
            <div>
              <h2 className="text-lg font-semibold">Personal Information</h2>
              <p className="mt-2 text-sm text-gray-400">
                Update your personal account details.
              </p>

              <div className="my-7 flex items-center gap-5">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-violet-600 text-2xl font-bold">
                  P
                </div>

                <div>
                  <p className="font-medium">{profile.name}</p>
                  <p className="mt-1 text-xs text-gray-400">{profile.role}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5">
                {[
                  { key: "name", label: "Full Name", icon: User },
                  { key: "email", label: "Email Address", icon: Mail },
                  { key: "phone", label: "Phone Number", icon: User },
                  { key: "role", label: "Job Role", icon: Building2 },
                  { key: "location", label: "Location", icon: Globe },
                ].map((field) => {
                  const Icon = field.icon;

                  return (
                    <div key={field.key}>
                      <label className="mb-2 block text-sm text-gray-300">
                        {field.label}
                      </label>

                      <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#0B0D12] px-3">
                        <Icon size={16} className="text-gray-500" />
                        <input
                          value={profile[field.key as keyof typeof profile]}
                          type={field.key === "email" ? "email" : "text"}
                          onChange={(e) =>
                            setProfile({
                              ...profile,
                              [field.key]: e.target.value,
                            })
                          }
                          className="w-full bg-transparent py-3 text-sm outline-none"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Company */}
          {activeTab === "Company" && (
            <div>
              <h2 className="text-lg font-semibold">Company Information</h2>
              <p className="mt-2 text-sm text-gray-400">
                Manage your organization details.
              </p>

              <div className="mt-7 space-y-5">
                {[
                  { key: "name", label: "Company Name" },
                  { key: "website", label: "Website" },
                  { key: "industry", label: "Industry" },
                  { key: "size", label: "Company Size" },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="mb-2 block text-sm text-gray-300">
                      {field.label}
                    </label>
                    <input
                      value={company[field.key as keyof typeof company]}
                      onChange={(e) =>
                        setCompany({
                          ...company,
                          [field.key]: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-white/10 bg-[#0B0D12] p-3 text-sm outline-none focus:border-violet-500"
                    />
                  </div>
                ))}

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Company Description
                  </label>
                  <textarea
                    rows={4}
                    value={company.description}
                    onChange={(e) =>
                      setCompany({
                        ...company,
                        description: e.target.value,
                      })
                    }
                    className="w-full resize-none rounded-lg border border-white/10 bg-[#0B0D12] p-3 text-sm outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Notifications */}
          {activeTab === "Notifications" && (
            <div>
              <h2 className="text-lg font-semibold">Notification Preferences</h2>
              <p className="mt-2 text-sm text-gray-400">
                Choose which updates you want to receive.
              </p>

              <div className="mt-7 space-y-6">
                {[
                  {
                    key: "newApplications" as const,
                    title: "New Applications",
                    description: "Receive updates when candidates apply.",
                  },
                  {
                    key: "interviewReminders" as const,
                    title: "Interview Reminders",
                    description: "Get notified about upcoming interviews.",
                  },
                  {
                    key: "candidateUpdates" as const,
                    title: "Candidate Updates",
                    description: "Receive candidate status change alerts.",
                  },
                  {
                    key: "weeklyReports" as const,
                    title: "Weekly Reports",
                    description: "Receive weekly recruitment summaries.",
                  },
                  {
                    key: "marketingEmails" as const,
                    title: "Product Updates",
                    description: "Receive product news and announcements.",
                  },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between border-b border-white/5 pb-5">
                    <div>
                      <p className="text-sm font-medium">{item.title}</p>
                      <p className="mt-1 text-xs text-gray-400">
                        {item.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={notifications[item.key]}
                      onClick={() =>
                        updateNotification(
                          item.key,
                          !notifications[item.key]
                        )
                      }
                      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                        notifications[item.key]
                          ? "bg-violet-600"
                          : "bg-gray-600"
                      }`}
                    >
                      <span
                        className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                          notifications[item.key]
                            ? "left-6"
                            : "left-1"
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Security */}
          {activeTab === "Security" && (
            <div>
              <h2 className="text-lg font-semibold">Security Settings</h2>
              <p className="mt-2 text-sm text-gray-400">
                Manage your account security preferences.
              </p>

              <div className="mt-7 space-y-6">
                <div className="flex items-center justify-between border-b border-white/5 pb-5">
                  <div className="flex items-center gap-3">
                    <Lock className="text-violet-400" size={22} />
                    <div>
                      <p className="text-sm font-medium">
                        Two-Factor Authentication
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        Require an additional verification step.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={security.twoFactor}
                    onClick={() =>
                      updateSecurity("twoFactor", !security.twoFactor)
                    }
                    className={`relative h-6 w-11 rounded-full ${
                      security.twoFactor ? "bg-violet-600" : "bg-gray-600"
                    }`}
                  >
                    <span
                      className={`absolute top-1 h-4 w-4 rounded-full bg-white ${
                        security.twoFactor ? "left-6" : "left-1"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between border-b border-white/5 pb-5">
                  <div className="flex items-center gap-3">
                    <Shield className="text-violet-400" size={22} />
                    <div>
                      <p className="text-sm font-medium">Login Alerts</p>
                      <p className="mt-1 text-xs text-gray-400">
                        Get notified about new account logins.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={security.loginAlerts}
                    onClick={() =>
                      updateSecurity("loginAlerts", !security.loginAlerts)
                    }
                    className={`relative h-6 w-11 rounded-full ${
                      security.loginAlerts ? "bg-violet-600" : "bg-gray-600"
                    }`}
                  >
                    <span
                      className={`absolute top-1 h-4 w-4 rounded-full bg-white ${
                        security.loginAlerts ? "left-6" : "left-1"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Save */}
          <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
            <p className="text-xs text-gray-500">
              {saved ? "Demo settings updated in current session." : "Changes are not yet connected to a server."}
            </p>

            <button
              onClick={saveSettings}
              className="flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-3 text-sm font-semibold hover:bg-violet-700"
            >
              <Save size={17} />
              Save Changes
            </button>
          </div>

        </section>
      </div>
    </div>
  );
}
