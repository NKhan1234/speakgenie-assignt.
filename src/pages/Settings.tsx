import { DashboardLayout } from "../components/dashboard-layout";
import { ProfileSettings } from "../components/profile-settings";
import { SystemSettings } from "../components/system-settings";

import DataManagement from "../components/data-management";
import NotificationSettings from "../components/notification-settings";

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="p-8 space-y-8">
        <div className="mb-8">
          <h1 className="font-heading text-3xl font-bold text-gray-900 mb-2">
            Settings
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ProfileSettings />
          <SystemSettings />
          <NotificationSettings />
          <DataManagement />
        </div>
      </div>
    </DashboardLayout>
  );
}
