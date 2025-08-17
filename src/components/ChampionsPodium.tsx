import { Trophy } from "lucide-react";

const topStudents = [
  {
    rank: 2,
    name: "Hvff",
    img: "Hvf",
    class: "Class 7",
    points: 295,
    color: "bg-gray-400",
    border: "border-gray-300",
  },
  {
    rank: 1,
    name: "Ahan Kumar",
    img: "/man2.jpg",
    class: "Class 8",
    points: 830,
    color: "bg-yellow-400",
    border: "border-yellow-400",
  },
  {
    rank: 3,
    name: "Flower Girl",
    img: "/man1.jpg",
    class: "Class 6",
    points: 190,
    color: "bg-orange-400",
    border: "border-orange-400",
  },
];

export default function ChampionsPodium() {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="text-center mb-8 bg-amber-100 py-10 rounded-t-xl">
        <h2 className="text-blue-600 text-lg font-semibold flex items-center justify-center gap-2">
          <span role="img" aria-label="medal">
            🏅
          </span>
          Champions Podium
          <span role="img" aria-label="medal">
            🏅
          </span>
        </h2>
        <p className="text-amber-500 text-sm">This month's top 3 achievers</p>
      </div>

      <div className="flex justify-center items-end gap-6">
        <div className="flex flex-col items-center">
          <div
            className={`relative w-20 h-20 rounded-full border-4 ${topStudents[0].border} flex items-center justify-center overflow-hidden`}
          >
            <img
              src={topStudents[0].img}
              alt={topStudents[0].name}
              className="w-full h-full object-cover"
            />
            <span className="absolute -top-3 right-0 bg-gray-400 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold">
              2
            </span>
          </div>
          <div
            className={`${topStudents[0].color} text-white rounded-t-xl px-4 py-3 mt-2 w-28 text-center`}
          >
            <p className="text-sm">{topStudents[0].name}</p>
            <p className="text-xs">{topStudents[0].class}</p>
            <p className="font-bold">{topStudents[0].points} pts</p>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div
            className={`relative w-24 h-24 rounded-full border-4 ${topStudents[1].border} flex items-center justify-center overflow-hidden`}
          >
            <img
              src={topStudents[1].img}
              alt={topStudents[1].name}
              className="w-full h-full object-cover"
            />
            <Trophy className="absolute -top-4 right-0 text-yellow-500 w-6 h-6" />
          </div>
          <div
            className={`${topStudents[1].color} text-white rounded-t-xl px-4 py-3 mt-2 w-32 text-center`}
          >
            <p className="text-sm">{topStudents[1].name}</p>
            <p className="text-xs">{topStudents[1].class}</p>
            <p className="font-bold">{topStudents[1].points} pts</p>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div
            className={`relative w-20 h-20 rounded-full border-4 ${topStudents[2].border} flex items-center justify-center overflow-hidden`}
          >
            <img
              src={topStudents[2].img}
              alt={topStudents[2].name}
              className="w-full h-full object-cover"
            />
            <span className="absolute -top-3 right-0 bg-orange-400 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold">
              3
            </span>
          </div>
          <div
            className={`${topStudents[2].color} text-white rounded-t-xl px-4 py-3 mt-2 w-28 text-center`}
          >
            <p className="text-sm">{topStudents[2].name}</p>
            <p className="text-xs">{topStudents[2].class}</p>
            <p className="font-bold">{topStudents[2].points} pts</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 mt-8 flex-wrap">
        <input
          type="text"
          placeholder="Search students..."
          className="border rounded-lg px-3 py-2 flex-1 min-w-[200px]"
        />
        <select className="border rounded-lg px-3 py-2">
          <option>All Classes</option>
        </select>
        <select className="border rounded-lg px-3 py-2">
          <option>This Month</option>
        </select>
        <button className="border rounded-lg px-4 py-2 bg-gray-100">
          More Filters
        </button>
      </div>
    </div>
  );
}
