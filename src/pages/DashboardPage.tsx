import { DashboardLayout } from "../components/dashboard-layout";
import { MetricCard } from "../components/metric-card";
import { ClassEnrollmentChart } from "../components/class-enrollment-chart";
import { PerformanceDistributionChart } from "../components/performance-distribution-chart";
import { Leaderboard } from "../components/leaderboard";
import { QuickStats } from "../components/quick-stats";
import { StudentsDirectory } from "../components/students-directory";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="p-8 space-y-8">
        <div className="mb-8 flex flex-col sm:flex-row items-center justify-between gap-y-2">
          <div className="">
            <h1 className="font-heading text-3xl font-bold text-blue-500 mb-2">
              Greenwood Elementary School
            </h1>
            <p className="text-gray-600">
              Welcome back, School Admin! Here's your school's overview.
            </p>
          </div>
          <p className="text-sm text-gray-500 py-1 px-2 border border-solid border-gray-300 rounded-md">
            CBSE Board • Last updated: 12/08/2025, 15:46:57
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="TOTAL STUDENTS"
            value={245}
            change="+12% from last month"
          />
          <MetricCard
            title="TOTAL CLASSES"
            value={8}
            change="+8% from last month"
          />
          <MetricCard
            title="AVG. PERFORMANCE"
            value="86.2%"
            change="+5% from last month"
          />
          <MetricCard
            title="TOP PERFORMER"
            value="830 pts"
            change="Ahan K. Class 8"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ClassEnrollmentChart />
          <PerformanceDistributionChart />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-1 gap-8">
          <Leaderboard />
          <QuickStats />
          <StudentsDirectory />
        </div>
      </div>
    </DashboardLayout>
  );
}
