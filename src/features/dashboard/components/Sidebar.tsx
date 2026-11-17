import {
  CheckSquare,
  FolderKanban,
  LayoutDashboard,
  Settings,
  Users,
  Activity,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Projects", icon: FolderKanban },
  { name: "Tasks", icon: CheckSquare, active: true },
  { name: "Team", icon: Users },
  { name: "Settings", icon: Settings },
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
            <a
              key={item.name}
              className={`flex gap-3 items-center rounded px-3 py-2 font-semibold
                    ${item.active === true ? "bg-teal-800" : ""}
                    `}
            >
              <Icon size={19} />
              {item.name}
            </a>
          );
        })}
      </nav>
    </aside>
  );
};
export default Sidebar;
