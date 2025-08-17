"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const skills = [
  {
    name: "Vocabulary",
    value: 82,
    color: "bg-blue-500",
    barColor: "#3B82F6",
    improvement: "+5%",
  },
  {
    name: "Grammar",
    value: 78,
    color: "bg-green-500",
    barColor: "#10B981",
    improvement: "+8%",
  },
  {
    name: "Pronunciation",
    value: 76,
    color: "bg-orange-500",
    barColor: "#F59E0B",
    improvement: "+12%",
  },
  {
    name: "Listening",
    value: 85,
    color: "bg-purple-500",
    barColor: "#8B5CF6",
    improvement: "+3%",
  },
  {
    name: "Speaking",
    value: 74,
    color: "bg-red-500",
    barColor: "#EF4444",
    improvement: "+15%",
  },
];

export default function SkillPerformance() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          Average Performance by Skill Area
        </h2>
        <p className="text-sm text-gray-600">
          Individual skill performance metrics and improvements
        </p>
      </div>

      {/* Progress Bars */}
      <div className="space-y-4">
        {skills.map((skill) => (
          <div key={skill.name}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-700">{skill.name}</span>
              <span className="font-medium text-gray-900">{skill.value}%</span>
            </div>
            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`${skill.color} h-2 rounded-full`}
                style={{ width: `${skill.value}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Bar Chart */}
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={skills}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" radius={[6, 6, 0, 0]}>
              {skills.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.barColor} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Improvements Section */}
      <div className="bg-gray-50 p-4 rounded-xl grid grid-cols-2 gap-3">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="flex items-center justify-between bg-white border border-gray-200 rounded-lg px-3 py-2"
          >
            <span className="text-sm text-gray-700">{skill.name}</span>
            <span className="text-sm font-semibold text-green-600">
              {skill.improvement}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
