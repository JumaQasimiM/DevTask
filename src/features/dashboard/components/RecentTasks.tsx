import { CheckSquare, Plus, Users } from "lucide-react";

const RecentTask = () => {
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
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3 p-3">
      <section className="min-w-0 border border-gray-300 rounded p-5 shadow-md xl:col-span-2">
        {/* ================ Table ============= */}
        {/* header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Recent Tasks</h2>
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
        <h1 className="text-2xl font-bold mb-5 text-gray-800">Quick Actions</h1>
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
  );
};

export default RecentTask;
