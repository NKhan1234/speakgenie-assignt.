import { Eye } from "lucide-react";

interface Student {
  rank: number;
  name: string;
  img: string;
  class: string;
  points: number;
  accuracy: number;
  streak: number;
  lessons: number;
  avatar: string;
}

const topStudents: Student[] = [
  {
    rank: 1,
    name: "Ahan Kumar",
    img: "/man1.jpg",
    class: "Class 8",
    points: 830,
    accuracy: 96,
    streak: 15,
    lessons: 68,
    avatar: "AK",
  },
  {
    rank: 2,
    name: "Hvff",
    img: "/man2.jpg",
    class: "Class 7",
    points: 295,
    accuracy: 94,
    streak: 12,
    lessons: 45,
    avatar: "HV",
  },
  {
    rank: 3,
    name: "Flower Girl",
    img: "/man1.jpg",
    class: "Class 6",
    points: 190,
    accuracy: 93,
    streak: 8,
    lessons: 38,
    avatar: "FG",
  },
  {
    rank: 4,
    name: "12 June Child Test",
    img: "/man2.jpg",
    class: "Class 5",
    points: 165,
    accuracy: 92,
    streak: 6,
    lessons: 32,
    avatar: "JC",
  },
  {
    rank: 5,
    name: "Hcdff",
    img: "/man2.jpg",
    class: "Class 4",
    points: 160,
    accuracy: 91,
    streak: 5,
    lessons: 30,
    avatar: "HC",
  },
  {
    rank: 6,
    name: "Eva",
    img: "/man1.jpg",
    class: "Class 3",
    points: 145,
    accuracy: 90,
    streak: 4,
    lessons: 28,
    avatar: "EV",
  },
  {
    rank: 7,
    name: "Sophia Kim",
    img: "/man2.jpg",
    class: "Class 2",
    points: 138,
    accuracy: 89,
    streak: 7,
    lessons: 26,
    avatar: "SK",
  },
  {
    rank: 8,
    name: "James Wilson",
    img: "/man2.jpg",
    class: "Class 6",
    points: 132,
    accuracy: 88,
    streak: 3,
    lessons: 24,
    avatar: "JW",
  },
  {
    rank: 9,
    name: "Olivia Davis",
    img: "/man2.jpg",
    class: "Class 5",
    points: 128,
    accuracy: 87,
    streak: 9,
    lessons: 22,
    avatar: "OD",
  },
  {
    rank: 10,
    name: "Liam Garcia",
    img: "/man2.jpg",
    class: "Class 1",
    points: 120,
    accuracy: 86,
    streak: 2,
    lessons: 20,
    avatar: "LG",
  },
];

export function LeaderboardOther() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="font-heading text-lg font-semibold text-blue-500">
          🎖️🏅🥈 Complete Rankings
        </h2>
        <p className="text-sm text-gray-600">
          All students ranked by points earned this month
        </p>
      </div>

      {/* Student List */}
      <div className="flex flex-col gap-3">
        {topStudents.map((student) => {
          const bgColor =
            student.rank === 1
              ? "bg-yellow-50 border-yellow-100"
              : student.rank === 2
              ? "bg-gray-50 border-gray-100"
              : student.rank === 3
              ? "bg-orange-50 border-orange-100"
              : "bg-white border-gray-100";

          return (
            <div
              key={student.rank}
              className={`flex items-center justify-between border rounded-lg p-4 ${bgColor}`}
            >
              {/* Left section */}
              <div className="flex items-center gap-3">
                {/* Rank Badge */}
                {student.rank <= 3 ? (
                  <div
                    className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold ${
                      student.rank === 1
                        ? "bg-yellow-400 text-white"
                        : student.rank === 2
                        ? "bg-gray-400 text-white"
                        : "bg-orange-400 text-white"
                    }`}
                  >
                    {student.rank === 1
                      ? "🥇"
                      : student.rank === 2
                      ? "🥈"
                      : "🥉"}
                  </div>
                ) : (
                  <div className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-100 text-blue-700 text-sm font-bold">
                    #{student.rank}
                  </div>
                )}

                <img
                  src={student.img}
                  alt={student.name}
                  className="w-10 h-10 rounded-full object-cover"
                />

                <div>
                  <h4 className="text-sm font-medium text-gray-900">
                    {student.name}
                  </h4>
                  <p className="text-xs text-gray-600">{student.class}</p>
                  <p className="">👑🥈🏅🎓</p>
                </div>
              </div>

              {/* Right section */}
              <div className="flex items-center gap-6">
                {/* Points */}
                <div className="text-right">
                  <p className="text-sm font-semibold text-orange-500">
                    {student.points}
                  </p>
                  <p className="text-xs text-gray-500">points</p>
                </div>

                {/* Accuracy */}
                <div className="flex flex-col items-center">
                  <span className="text-xs font-medium text-green-600">
                    {student.accuracy}%
                  </span>
                </div>

                <div className="grid">
                  <p className="text-gray-500">
                    <i className="ri-fire-line text-amber-400"></i>{" "}
                    {student.streak}
                  </p>
                  <button className="flex items-center gap-1 border border-gray-200 text-gray-600 text-xs px-2 py-1 rounded-md hover:bg-gray-100 transition">
                    <Eye className="w-3 h-3" /> View
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
