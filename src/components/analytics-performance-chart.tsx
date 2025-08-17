import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

const performanceData = [
  { name: "Excellent (85-100%)", value: 40, color: "#10b981" },
  { name: "Good (70-84%)", value: 45, color: "#3b82f6" },
  { name: "Needs Improvement (<70%)", value: 15, color: "#ef4444" },
];

export function AnalyticsPerformanceChart() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
      {/* Header */}
      <div className="mb-4">
        <h2 className="font-semibold text-lg text-gray-900">
          Student Performance Distribution
        </h2>
        <p className="text-sm text-gray-600">
          Overall accuracy breakdown across all students
        </p>
      </div>

      {/* Chart */}
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={performanceData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
            >
              {performanceData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-white border border-gray-200 p-2 rounded shadow-md text-sm">
                      <p className="font-semibold">{payload[0].name}</p>
                      <p className="text-gray-600">{payload[0].value}%</p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
