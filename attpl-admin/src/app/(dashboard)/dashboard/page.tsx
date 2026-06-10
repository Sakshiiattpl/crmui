import StatCard from "@/components/shared/dashboard/StatCard";
import QuickActions from "@/components/shared/dashboard/QuickActions";
import RecentActivity from "@/components/shared/dashboard/RecentActivity";
import SystemStatus from "@/components/shared/dashboard/SystemStatus";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold">
          Dashboard
        </h1>

        <p className="text-gray-500">
          Welcome to ATTPL Enterprise Platform
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Users"
          value="1,245"
          growth="+12%"
        />

        <StatCard
          title="Leads"
          value="3,892"
          growth="+18%"
        />

        <StatCard
          title="Investors"
          value="287"
          growth="+9%"
        />

        <StatCard
          title="Revenue"
          value="₹12.4 Cr"
          growth="+21%"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <QuickActions />
        <SystemStatus />
      </div>

      <RecentActivity />
    </div>
  );
}