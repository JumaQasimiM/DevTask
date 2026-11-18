import { NavLink } from "react-router-dom";
import {
  CheckSquare,
  FolderKanban,
  LayoutDashboard,
  Settings,
  Users,
  Activity,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", path: "/app", icon: LayoutDashboard },
  { name: "Projects", path: "/app/projects", icon: FolderKanban },
  { name: "Tasks", path: "/app/tasks", icon: CheckSquare },
  { name: "Team", path: "/app/team", icon: Users },
  { name: "Settings", path: "/app/settings", icon: Settings },
];
const Sidebar = () => {
  return (
    <aside className="hidden min-h-screen w-62 shrink-0  p-6 lg:flex md:flex-col border border-gray-400 bg-gray-800 text-white">
      {/* Sidebar */}

      <h1 className="flex items-center gap-2 mb-10 font-bold tracking-tight">
        <Activity size={22} className="text-teal-600" />
        DevTask
      </h1>

      <h1 className="my-2 text-gray-300 font-semibold  uppercase tracking-wider">
        WORKSPACE
      </h1>
      <nav className="space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              to={item.path}
              key={item.path}
              // =========================================
              // the path is app/project or dashboard ... and dashboard is alwas active , then i have (end) used , /app ignore juzt /dashboard or project ...
              end={item.path === "/app"}
              // ==========================================
              // className={`flex gap-3 items-center rounded px-3 py-2 font-semibold
              //       ${item.active === true ? "bg-teal-800" : ""}
              //       `}

              className={({ isActive }) =>
                `flex gap-3 items-center rounded px-3 py-2 font-semibold ${isActive ? "bg-teal-800" : "hover:bg-teal-600"}`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};
export default Sidebar;
