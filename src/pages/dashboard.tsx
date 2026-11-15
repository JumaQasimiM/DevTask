import {
  CheckSquare,
  FolderKanban,
  LayoutDashboard,
  Settings,
  Users,
  Activity,
  Bell,
  Plus,
} from "lucide-react";

// image
import avator from "../assets/bg-1.png";
import StatCard from "../features/dashboard/components/StatCard";
import RecentTask from "../features/dashboard/components/RecentTasks";

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Projects", icon: FolderKanban },
  { name: "Tasks", icon: CheckSquare, active: true },
  { name: "Team", icon: Users },
  { name: "Settings", icon: Settings },
];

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
          <section className=" flex justify-between items-center gap-3 bg-gray-200">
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
          {/* ==================== content ================*/}
          <div className="p-3">
            {/* ========================= Welcome header ===================== */}
            <section className="grid grid-cols-1 md:grid-cols-2">
              {/* left div - state card and welcome msg */}
              <div className="flex flex-col m-3 space-y-4">
                {/* welcome div */}
                <div className="mb-4">
                  <h1 className="font-semibold text-2xl text-gray-800">
                    Welcome back! martin
                  </h1>
                  <p className="text-gray-500 text-sm">
                    Here's your state progress for the week.
                  </p>
                </div>
                {/* state cards div */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <StatCard />
                </div>
              </div>
              {/* right div state chart */}
              <div className="bg-gray-100 m-3 p-3 shadow outline outline-gray-300 rounded">
                <p className="mb-2 font-semibold text-gray-600">
                  Task Completion Weekly
                </p>
                <p>
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                  Dolores eveniet quae aut sunt facilis quos repellat? Illo,
                  amet ad animi tenetur nemo reiciendis dolorum recusandae qui
                  suscipit dicta cupiditate dignissimos.
                </p>
              </div>
            </section>
            {/* =================== charts ================ */}
            <section className="grid grid-cols-1 md:grid-cols-2">
              <div>
                ölsaml
                {/* chart - show the my tasks , inprogerss, complete... */}
              </div>
              <div>{/* table , show data in a table */}</div>
            </section>

            {/* ========================================= Recent Tasks  ===========================================*/}
            <RecentTask />

            {/* ========================================= footer =========================================*/}
            <footer className="border-t border-t-gray-300 p-4 pt-5 my-2 text-center text-sm text-gray-800 ">
              <p>&copy; 2026 DevTask, All rights reserved.</p>
            </footer>
          </div>
          {/* ===================================== end content ============================ */}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
