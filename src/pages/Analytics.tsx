import { DashboardLayout } from "../components/dashboard-layout";
import { MetricCard } from "../components/metric-card";
import { AnalyticsPerformanceChart } from "../components/analytics-performance-chart";
import { EngagementTrendsChart } from "../components/engagement-trends-chart";
import SkillPerformance from "../components/skill-performance-chart";

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="p-8 space-y-8">
        <div className="mb-8">
          <h1 className="font-heading text-3xl font-bold text-gray-900 mb-2">
            Analytics & Reports
          </h1>
          <p className="text-gray-600">
            Comprehensive insights into learning patterns and student
            performance
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Total Learning Hours"
            value="2,847"
            change="+12% from last month"
          />
          <MetricCard
            title="Lessons Completed"
            value="1,892"
            change="+18% from last month"
          />
          <MetricCard
            title="Average Session Time"
            value="24 min"
            change="+8% from last month"
          />
          <MetricCard
            title="Active Students"
            value="1,156"
            change="+5% from last month"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnalyticsPerformanceChart />
          <SkillPerformance />
        </div>

        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8">
          <EngagementTrendsChart />
        </div>
      </div>
    </DashboardLayout>
  );
}
