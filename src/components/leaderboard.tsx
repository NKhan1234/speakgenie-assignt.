import { Flame, BookOpen } from "lucide-react";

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

export function Leaderboard() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <div className="mb-6">
        <h2 className="font-heading text-lg font-semibold text-blue-500">
          🎖️🏅🥈 School Leaderboard - Top 10 Champions
        </h2>
        <p className="text-sm text-gray-600">
          Our highest performing students this month with points and
          achievements
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {topStudents.map((student) => (
          <div
            key={student.rank}
            className="bg-white border border-gray-100 rounded-lg shadow hover:shadow-md transition p-4 flex flex-col items-center"
          >
            {/* Rank */}
            <div
              className={`w-10 h-10 flex items-center justify-center rounded-full text-sm font-bold mb-3 ${
                student.rank === 1
                  ? "bg-yellow-100 text-yellow-800"
                  : student.rank === 2
                  ? "bg-gray-100 text-gray-800"
                  : student.rank === 3
                  ? "bg-orange-100 text-orange-800"
                  : "bg-blue-100 text-blue-800"
              }`}
            >
              #{student.rank}
            </div>

            {/* Avatar */}
            <div className="w-16 h-16 flex items-center justify-center rounded-3xl bg-amber-400 text-white text-lg font-medium mb-3">
              <img
                src={student.img}
                alt=""
                className="w-10 h-10 rounded-full object-cover"
              />
            </div>

            {/* Name & Class */}
            <h4 className="font-medium text-sm text-gray-900">
              {student.name}
            </h4>
            <p className="text-sm text-gray-600">{student.class}</p>

            {/* Points & Accuracy */}
            <div className="mt-2 text-center">
              <p className="font-semibold text-blue-600">
                {student.points} pts
              </p>
              <p className="text-sm text-gray-600">
                {student.accuracy}% Accuracy
              </p>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-4 mt-3 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <BookOpen className="w-4 h-4" /> {student.lessons}
              </div>
              <div className="flex items-center gap-1">
                <Flame className="w-4 h-4" /> {student.streak} days
              </div>
            </div>

            {/* Button */}
            <button className="mt-4 px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-100 transition">
              View Profile
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
