import { Trophy, Flame, BookOpen } from "lucide-react";

export function QuickStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Top Scorer */}
      <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 border border-yellow-200 rounded-lg shadow-sm">
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 bg-yellow-500 rounded-lg">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-yellow-800">Top Scorer</p>
              <p className="font-heading font-bold text-yellow-900">
                Ahan Kumar - 830 pts
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 rounded-lg shadow-sm">
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 bg-orange-500 rounded-lg">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-orange-800">
                Longest Streak
              </p>
              <p className="font-heading font-bold text-orange-900">
                Ahan Kumar - 15 days
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Most Lessons */}
      <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg shadow-sm">
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 bg-blue-500 rounded-lg">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-blue-800">Most Lessons</p>
              <p className="font-heading font-bold text-blue-900">
                Ahan Kumar - 68 lessons
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
