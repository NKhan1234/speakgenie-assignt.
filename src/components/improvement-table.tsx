import { TrendingUp, TrendingDown } from "lucide-react";

const improvementData = [
  { skill: "Vocabulary", improvement: 5, isPositive: true },
  { skill: "Grammar", improvement: 8, isPositive: true },
  { skill: "Pronunciation", improvement: 12, isPositive: true },
  { skill: "Listening", improvement: 3, isPositive: true },
  { skill: "Speaking", improvement: 15, isPositive: true },
];

export function ImprovementTable() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
      <div className="mb-4">
        <h2 className="font-heading text-lg font-semibold text-gray-900">
          Month-over-Month Improvement
        </h2>
        <p className="text-sm text-gray-600">
          Performance changes across different skill areas
        </p>
      </div>

      <div className="space-y-4">
        {improvementData.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 rounded-lg bg-gray-50"
          >
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
              <span className="font-medium text-gray-900">{item.skill}</span>
            </div>
            <div
              className={`flex items-center gap-2 ${
                item.isPositive ? "text-green-600" : "text-red-600"
              }`}
            >
              {item.isPositive ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span className="font-semibold">
                {item.isPositive ? "+" : "-"}
                {item.improvement}%
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="w-5 h-5 text-blue-600" />
          <span className="font-semibold text-blue-900">Overall Trend</span>
        </div>
        <p className="text-sm text-blue-800">
          All skill areas showing positive improvement this month, with Speaking
          leading at +15% growth.
        </p>
      </div>
    </div>
  );
}
