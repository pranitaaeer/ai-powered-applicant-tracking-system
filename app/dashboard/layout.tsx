import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#0B0D12]">
      <Sidebar />

      <main className="ml-64">
        <Header />
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}