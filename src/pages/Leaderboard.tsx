import ChampionsPodium from "../components/ChampionsPodium";
import { DashboardLayout } from "../components/dashboard-layout";
import { LeaderboardOther } from "../components/LeaderboardOther";

export default function LeaderboardPage() {
  return (
    <DashboardLayout>
      <div className="p-8 space-y-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-heading text-3xl font-bold text-blue-500 mb-2">
              🏅🎖️🥈 School Leaderboard
            </h1>
            <p className="text-gray-600">
              Celebrating our top performers and encouraging healthy
              competition.
            </p>
          </div>

          <div className="flex items-center gap-2 py-1 px-2 rounded-md border border-solid border-gray-300">
            Updated:
            <div className="relative w-full ">
              <p className="text-gray-700 font-medium">
                {new Date().toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>
        </div>

        <ChampionsPodium />
        <LeaderboardOther />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="shadow-lg rounded-lg p-6">
            <div className="grid items-center justify-center text-center gap-3">
              <p className="text-2xl">👑</p>
              <div>
                <p className="text-sm font-medium text-yellow-800">
                  Current Champion
                </p>
                <p className="font-heading font-bold text-yellow-900">
                  Ahan Kumar
                </p>
                <p className="text-md text-yellow-700">830 points</p>
              </div>
            </div>
          </div>

          <div className="shadow-lg rounded-lg p-6">
            <div className="grid justify-center text-center items-center gap-3">
              <p className="text-2xl">🔥</p>
              <div>
                <p className="text-sm font-medium text-gray-800">
                  Longest Streak
                </p>
                <p className="font-heading font-bold text-gray-900">
                  Ahan Kumar
                </p>
                <p className="text-xs text-gray-700">15 days</p>
              </div>
            </div>
          </div>
          <div className="shadow-lg rounded-lg p-6">
            <div className="grid justify-center text-center items-center gap-3">
              <p className="text-2xl">⚡</p>
              <div>
                <p className="text-sm font-medium text-gray-800">Most Active</p>
                <p className="font-heading font-bold text-gray-900">
                  Ahan Kumar
                </p>
                <p className="text-xs text-gray-700">60 Lesson</p>
              </div>
            </div>
          </div>
          <div className="shadow-lg rounded-lg p-6">
            <div className="grid justify-center text-center items-center gap-3">
              <p className="text-2xl">🎯</p>
              <div>
                <p className="text-sm font-medium text-gray-800">
                  Highest Accurecy
                </p>
                <p className="font-heading font-bold text-gray-900">
                  Ahan Kumar
                </p>
                <p className="text-xs text-gray-700">96%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
