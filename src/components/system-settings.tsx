import { Settings } from "lucide-react";

export function SystemSettings() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-lg">
            <Settings className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              System Settings
            </h2>
            <p className="text-sm text-gray-600">
              Configure system preferences and default options
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div className="space-y-2">
          <label
            htmlFor="language"
            className="text-sm font-medium text-gray-700"
          >
            Default Language
          </label>
          <select
            id="language"
            defaultValue="english"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="english">English</option>
            <option value="spanish">Spanish</option>
            <option value="french">French</option>
            <option value="german">German</option>
          </select>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="timezone"
            className="text-sm font-medium text-gray-700"
          >
            Time Zone
          </label>
          <select
            id="timezone"
            defaultValue="eastern"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="eastern">UTC-5 (Eastern Time)</option>
            <option value="central">UTC-6 (Central Time)</option>
            <option value="mountain">UTC-7 (Mountain Time)</option>
            <option value="pacific">UTC-8 (Pacific Time)</option>
          </select>
        </div>

        <button className="w-full bg-blue-700 hover:bg-blue-700/80 text-white px-4 py-2 rounded-md text-sm font-medium">
          Save Settings
        </button>
      </div>
    </div>
  );
}
