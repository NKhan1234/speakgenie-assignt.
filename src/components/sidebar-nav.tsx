import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Trophy,
  Users,
  BarChart3,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

interface NavItem {
  name: string;
  href?: string;
  icon: LucideIcon;
}

const navigation: NavItem[] = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Leaderboard", href: "/leaderboard", icon: Trophy },
  { name: "Students", icon: Users }, // no href
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function SidebarNav() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const pathname = location.pathname;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="sm:hidden border border-blue-700 text-blue-700 fixed top-3 right-3 z-50 text-lg p-2 w-10 h-10 rounded-xl flex items-center justify-center bg-white"
      >
        {isOpen ? (
          <i className="ri-close-large-line"></i>
        ) : (
          <i className="ri-menu-line"></i>
        )}
      </button>

      <div
        className={`fixed sm:static top-0 left-0 z-40 h-full w-64 flex-col bg-white border-r border-gray-200 
        transition-transform duration-300 sm:translate-x-0
        ${isOpen ? "translate-x-0" : "-translate-x-full"} sm:flex`}
      >
        <div className="flex items-center gap-3 px-6 py-6 border-b border-gray-200">
          <div className="flex items-center justify-center w-8 h-8 bg-blue-600 rounded-xl">
            <i className="ri-bard-line text-white"></i>
          </div>
          <div>
            <h1 className="font-heading font-bold text-lg text-blue-500">
              SpeakGenie
            </h1>
            <p className="text-sm text-gray-500">Admin Panel</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            const content = (
              <div
                className={`w-full flex items-center gap-3 h-11 px-3 rounded-xl cursor-pointer transition 
                ${
                  isActive
                    ? "bg-blue-600 text-white hover:bg-blue-600/80"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </div>
            );

            return item.href ? (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsOpen(false)}
              >
                {content}
              </Link>
            ) : (
              <div key={item.name}>{content}</div>
            );
          })}
        </nav>

        <div className="px-4 py-4 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 bg-blue-600 rounded-xl">
              <span className="text-sm font-medium text-white">S</span>
            </div>
            <div className="flex items-center justify-center space-x-5">
              <div>
                <p className="text-sm font-medium text-gray-900 truncate">
                  School Admin
                </p>
                <p className="text-xs text-blue-500 truncate">
                  Greenwood Elementary
                </p>
              </div>
              <p className="text-gray-400 text-sm cursor-pointer">
                <i className="ri-logout-box-r-line"></i>
              </p>
            </div>
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/40 sm:hidden z-30"
        ></div>
      )}
    </div>
  );
}
