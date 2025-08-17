import { useState } from "react";

export default function NotificationSettings() {
  const [preferences, setPreferences] = useState({
    email: true,
    reports: true,
    alerts: false,
  });

  const togglePreference = (key: keyof typeof preferences) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          Notification Preferences
        </h2>
        <p className="text-sm text-gray-600">
          Manage how and when you receive notifications
        </p>
      </div>

      <div className="space-y-4">
        <label className="flex items-start justify-between cursor-pointer">
          <div>
            <p className="text-sm font-medium text-gray-800">
              Email Notifications
            </p>
            <p className="text-xs text-gray-500">Receive updates via email</p>
          </div>
          <input
            type="checkbox"
            checked={preferences.email}
            onChange={() => togglePreference("email")}
            className="h-4 w-4 text-blue-500 rounded border-gray-300"
          />
        </label>

        {/* Performance Reports */}
        <label className="flex items-start justify-between cursor-pointer">
          <div>
            <p className="text-sm font-medium text-gray-800">
              Performance Reports
            </p>
            <p className="text-xs text-gray-500">
              Weekly performance summaries
            </p>
          </div>
          <input
            type="checkbox"
            checked={preferences.reports}
            onChange={() => togglePreference("reports")}
            className="h-4 w-4 text-blue-500 rounded border-gray-300"
          />
        </label>

        {/* New School Alerts */}
        <label className="flex items-start justify-between cursor-pointer">
          <div>
            <p className="text-sm font-medium text-gray-800">
              New School Alerts
            </p>
            <p className="text-xs text-gray-500">
              Notifications for new school registrations
            </p>
          </div>
          <input
            type="checkbox"
            checked={preferences.alerts}
            onChange={() => togglePreference("alerts")}
            className="h-4 w-4 text-blue-500 rounded border-gray-300"
          />
        </label>
      </div>
    </div>
  );
}
