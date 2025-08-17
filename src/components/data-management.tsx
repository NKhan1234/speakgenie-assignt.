export default function DataManagement() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Data Management</h2>
        <p className="text-sm text-gray-600">
          Export data and manage system backups
        </p>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-medium text-gray-700">Export Data</h3>
        <div className="flex flex-wrap gap-3">
          <button className="px-4 py-2 text-sm font-medium border border-gray-200 rounded-full shadow-sm hover:bg-gray-50 transition">
            Export Student Data
          </button>
          <button className="px-4 py-2 text-sm font-medium border border-gray-200 rounded-full shadow-sm hover:bg-gray-50 transition">
            Export School Reports
          </button>
          <button className="px-4 py-2 text-sm font-medium border border-gray-200 rounded-full shadow-sm hover:bg-gray-50 transition">
            Export Analytics
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-medium text-gray-700">Backup</h3>
        <button className="px-4 py-2 text-sm font-medium border border-gray-200 rounded-full shadow-sm hover:bg-gray-50 transition">
          Create Backup
        </button>
        <p className="text-xs text-gray-500">Last backup: March 15, 2024</p>
      </div>
    </div>
  );
}
