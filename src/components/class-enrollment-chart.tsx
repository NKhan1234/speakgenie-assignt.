import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const enrollmentData = [
  { class: "Class 1", students: 32 },
  { class: "Class 2", students: 28 },
  { class: "Class 3", students: 35 },
  { class: "Class 4", students: 30 },
  { class: "Class 5", students: 33 },
  { class: "Class 6", students: 29 },
  { class: "Class 7", students: 31 },
  { class: "Class 8", students: 27 },
];

export function ClassEnrollmentChart() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-900">
          Class-wise Student Enrollment
        </h2>
        <p className="text-sm text-gray-600">
          Student distribution across different grades
        </p>
      </div>

      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={enrollmentData}>
            <XAxis dataKey="class" />
            <YAxis />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #ccc",
                borderRadius: "6px",
              }}
              cursor={{ fill: "rgba(0,0,0,0.05)" }}
            />
            <Bar dataKey="students" fill="#2563eb" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
