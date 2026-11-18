import { FolderKanban } from "lucide-react";
import StatCard from "../features/dashboard/components/StatCard";

const Projects = () => {
  return (
    <section className="w-full md:p-3">
      {/* ================= header =================== */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 m-3">
        {/* left div (state cards and title) */}
        <section className="flex flex-col gap-3 ">
          {/* titile sectin */}
          <div className="flex justify-between items-center">
            {/* title section */}
            <div className="flex items-center gap-3">
              <FolderKanban size={52} className="text-sky-800" />
              <div className="">
                <h2 className="text-2xl font-bold text-gray-600">
                  My Projects
                </h2>
                <p className="text-sm text-slate-400">manage all projects</p>
              </div>
            </div>
            {/* create btn section */}
            <button className="py-2 px-2 bg-sky-800 rounded text-white/90">
              create project
            </button>
          </div>
          {/* state cards section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <StatCard />
          </div>
        </section>
        {/* right div ( cahrt) */}
        <section className="flex flex-col space-y-2 outline outline-gray-300 rounded p-3 shadow">
          <h1 className="font-semibold">Projects Statistics</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum sed
            culpa reiciendis. Rerum sit aspernatur quibusdam recusandae,
            officia, earum, porro dolor adipisci voluptas rem incidunt eveniet
            voluptate delectus dignissimos quisquam.
          </p>
        </section>
      </div>
    </section>
  );
};

export default Projects;
