import {
  CheckSquare,
  FolderKanban,
  LayoutDashboard,
  Settings,
  Users,
  Activity,
  Bell,
  CalendarDays,
  CheckCircle2,
  Check,
  ArrowUpRight,
  Plus,
  AlertCircle,
  ArrowDownRight,
} from "lucide-react";

// image
import avator from "../assets/bg-1.png";

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Projects", icon: FolderKanban },
  { name: "Tasks", icon: CheckSquare, active: true },
  { name: "Team", icon: Users },
  { name: "Settings", icon: Settings },
];
// cards
const stats = [
  {
    title: "Total Tasks",
    value: 40,
    change: "+23%",
    icon: CheckSquare,
    positive: true,
    bg: "bg-sky-800",
  },
  {
    title: "In Progress",
    value: 10,
    change: "+23%",
    icon: Check,
    positive: true,
    bg: "bg-teal-400",
  },
  {
    title: "Completed",
    value: 6,
    change: "+23%",
    icon: CheckCircle2,
    positive: true,
    bg: "bg-green-200 ",
  },
  {
    title: "Overdue",
    value: "02",
    change: "-8%",
    icon: AlertCircle,
    positive: true,
    bg: "bg-rose-200",
  },
];
// recent tasks
const tasks = [
  {
    name: "Design Landing Page",
    project: "Website Design",
    date: "Apr 25, 2026",
    status: "In Progress",
    priority: "High",
  },
  {
    name: "Implement Authentication",
    project: "Dashboard App",
    date: "Apr 27, 2026",
    status: "Completed",
    priority: "Medium",
  },
  {
    name: "Update Documentation",
    project: "Documentation",
    date: "Apr 29, 2026",
    status: "Pending",
    priority: "Low",
  },
  {
    name: "Fix Responsive Layout",
    project: "Website Design",
    date: "May 02, 2026",
    status: "In Progress",
    priority: "High",
  },
];

// statusStyle
const statusStyle: Record<string, string> = {
  "In Progress": "text-white bg-teal-500",
  Completed: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
};
// priorityStyles
const priorityStyles: Record<string, string> = {
  High: "text-rose-600",
  Medium: "text-amber-600",
  Low: "text-slate-500",
};
const Dashboard = () => {
  return (
    <div className="w-full min-h-screen">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 border border-gray-400 bg-gray-800 text-white p-6 lg:flex md:flex-col">
          {/*  */}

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
        {/* main */}
        <main className="w-full">
          {/* header */}
          <section className=" flex justify-between items-center gap-3 bg-gray-50">
            {/* serach */}
            <div className="hidden sm:flex justify-between items-center gap-3 w-2/3 md:w-1/2 rounded border-none px-3 py-2 my-3">
              <input
                type="search"
                placeholder="Search ... "
                className="w-full p-3 rounded outline-2 outline-gray-400 focus:outline-gray-600"
              />
              <button className="outline-2 outline-gray-400 rounded p-3 cursor-pointer">
                Search
              </button>
            </div>
            <div className="flex items-center gap-2 mx-4 p-2">
              <div className="relative border-r-3 border-r-gray-400 px-3">
                <Bell size={32} className="font-semibold text-gray-600" />
                <span className="absolute -top-3 right-2 w-5 h-5 flex justify-center items-center px-1 rounded-full bg-orange-600 text-white text-xs font-semibold ring-2 ring-white">
                  23
                </span>
              </div>
              {/* pforfile */}
              <div className="flex flex-col leading-4">
                <span className="font-semibold text-gray-600">M.Juma </span>
                <span className="text-sm  text-gray-400">Owner</span>
              </div>
              {/* avatar */}
              <div className="relative">
                <img
                  src={avator}
                  alt="User Avatar"
                  className="w-10 h-10 object-cover outline-0 ring-2  ring-offset-3 ring-blue-400 rounded-full cursor-pointer"
                />
                {/* Online Status */}
                <span className="absolute w-3 h-3 rounded-full bg-green-400 -bottom-1 right-0" />
              </div>
            </div>
          </section>
          {/* ========================= Welcome header ===================== */}
          <section className="flex justify-between items-center px-3 py-3">
            <div>
              <h1 className="text-xl font-bold text-gray-700">
                Welcome back! Ali
              </h1>
              <h1 className="text-gray-500 text-sm">
                Here's what's happening with your work today!
              </h1>
            </div>

            <button className="flex items-center gap-1 bg-teal-600 px-2 py-1 rounded text-white text-sm transition delay-150 duration-300 ease-in-out hover:-translate-y-1  hover:bg-gray-800 cursor-pointer">
              <span className="font-bold text-xl">+</span>
              Create project
            </button>
          </section>
          {/* ============================================== */}

          {/* ============================= Cards ================== */}
          <section className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5  p-3">
            {stats.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  className={`${item.bg} gap-2 p-4 rounded cursor-pointer transition delay-150 duration-300 ease-in-out hover:-translate-y-2 outline outline-gray-400`}
                >
                  <div className="flex justify-between items-center">
                    <h1 className="text-gray-800 font-semibold">
                      {item.title}
                    </h1>

                    <Icon
                      size={28}
                      className={
                        item.title === "Overdue" ? "text-rose-700" : ""
                      }
                    />
                  </div>
                  <div className="flex justify-between items-center my-4">
                    <h1
                      className={`${item.title === "Overdue" ? "text-rose-800" : "text-gray-800"} text-2xl font-bold`}
                    >
                      {item.value}
                    </h1>

                    <p className="flex items-center gap-2 text-sm text-green-700">
                      {item.title === "Overdue" ? (
                        <ArrowDownRight size={16} className="text-rose-700" />
                      ) : (
                        <ArrowUpRight size={16} />
                      )}
                      <span>{item.change}</span>
                    </p>
                  </div>
                  <h1
                    className={`${item.title === "Overdue" ? "text-rose-800" : "text-green-700"} text-sm md:text-sm font-semibold`}
                  >
                    Compared to last month
                  </h1>
                </div>
              );
            })}
          </section>
          {/* =================== charts ================ */}
          <section className="grid grid-cols-1 md:grid-cols-2">
            <div>
              {/* chart - show the my tasks , inprogerss, complete... */}
            </div>
            <div>{/* table , show data in a table */}</div>
          </section>
          {/* ========================================= Recent Tasks  ===========================================*/}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 p-3">
            <section className="min-w-0 border border-gray-300 rounded p-5 shadow-md xl:col-span-2">
              {/* ================ Table ============= */}
              {/* header */}
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Recent Tasks
                  </h2>
                  <p className="mt-1 text-sm text-slate-400">
                    Track your latest activities
                  </p>
                </div>

                <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-800">
                  View all
                </button>
              </div>

              {/* table of content */}
              <div className="overflow-x-auto">
                <table className="w-full max-w-full text-left">
                  <thead>
                    <tr className="border-b border-b-gray-400 text-xs uppercase tracking-wide">
                      <th className="p-2 font-medium">TASK</th>
                      <th className="p-2 font-medium">PROJECT</th>
                      <th className="p-2 font-medium">DUE DATE</th>
                      <th className="p-2 font-medium">STATUS</th>
                      <th className="p-2 font-medium">PRIORITY</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tasks.map((item) => (
                      <tr className="border-b border-gray-400 last:border-0 hover:bg-gray-200 cursor-pointer">
                        <td className="py-5 pr-4 text-sm font-semibol text-gray-600d">
                          {item.name}
                        </td>
                        <td className="py-5 pr-4 text-sm  text-gray-600">
                          {item.project}
                        </td>

                        <td className="py-5 pr-4 text-sm  text-gray-600">
                          {item.date}
                        </td>
                        <td className="py-5 pr-4 text-sm ">
                          <span
                            className={`whitespace-nowrap rounded-full font-semibold px-2 py-1 ${statusStyle[item.status]}`}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td className="py-5 pr-4 text-sm">
                          <span
                            className={`whitespace-nowrap rounded-full font-semibold px-2 py-1 ${priorityStyles[item.priority]}`}
                          >
                            {item.priority}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            {/* ====================== Quick Actions ==================== */}
            <section className="border border-gray-300 rounded shadow-xl p-3 space-y-6">
              {/* title */}
              <h1 className="text-2xl font-bold mb-5 text-gray-800">
                Quick Actions
              </h1>
              <div className="flex items-center  gap-2 bg-teal-800 text-white/90 font-semibold rounded px-2 py-3 hover:bg-gray-800 hover:text-white transition delay-100 duration-300 ease-in-out cursor-pointer">
                {" "}
                <Plus size={19} className="" /> New Project
              </div>
              <div className="flex items-center  gap-2 text-gray-800 font-semibold outline outline-gray-400 rounded px-2 py-3 hover:bg-gray-800 hover:text-white  transition delay-100 duration-300 ease-in-out cursor-pointer">
                {" "}
                <CheckSquare size={19} className="text-indigo-600" /> New Task
              </div>
              <div className="flex items-center  gap-2 text-gray-800 font-semibold outline outline-gray-400 rounded px-2 py-3 hover:bg-gray-800 hover:text-white  transition delay-100 duration-300 ease-in-out cursor-pointer">
                {" "}
                <Users size={19} className="text-indigo-600" /> invite Member
              </div>
            </section>
          </div>
          {/* 'footer' */}
          <footer className="border-t border-t-gray-300 p-4 pt-5 my-2 text-center text-sm text-gray-800 ">
            <p>&copy; 2026 DevTask, All rights reserved.</p>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
