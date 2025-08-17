import {
  XAxis,
  YAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  Tooltip,
} from "recharts";

const engagementData = [
  { month: "Jan", hours: 420, sessions: 180 },
  { month: "Feb", hours: 380, sessions: 165 },
  { month: "Mar", hours: 450, sessions: 195 },
  { month: "Apr", hours: 520, sessions: 220 },
  { month: "May", hours: 480, sessions: 205 },
  { month: "Jun", hours: 597, sessions: 245 },
];

export function EngagementTrendsChart() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4 w-full">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-900">
          Student Engagement Trends
        </h2>
        <p className="text-sm text-gray-600">
          Monthly engagement patterns and learning time
        </p>
      </div>

      {/* Chart */}
      <div className="h-[300px]">
        <ResponsiveContainer height="100%">
          <BarChart data={engagementData}>
            <XAxis dataKey="month" stroke="#4B5563" />
            <YAxis stroke="#4B5563" />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #E5E7EB",
                borderRadius: "6px",
                padding: "8px",
              }}
              labelStyle={{ fontWeight: "bold", color: "#111827" }}
              itemStyle={{ color: "#2563eb" }}
            />
            <Bar dataKey="hours" fill="#2563eb" radius={[4, 4, 0, 0]} />
            <Bar dataKey="sessions" fill="#006400" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
