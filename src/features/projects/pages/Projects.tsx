import { Link } from "react-router-dom";
import { FolderKanban } from "lucide-react";

import StatCard from "../../dashboard/components/StatCard";
import { ProjectsTable } from "../components/ProjectsTable";

export const Projects = () => {
  return (
    <section className="w-full md:p-3">
      {/* ================= header =================== */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 m-3">
        {/* left div (state cards and title) */}
        <section className="flex flex-col gap-3 ">
          {/* titile sectin */}
          <div className="flex justify-between items-center">
            {/* title section */}
            <div className="flex items-center gap-3">
              <FolderKanban size={42} className="text-sky-800" />
              <div className="">
                <h2 className="text-xl font-bold text-gray-600">My Projects</h2>
                <p className="text-sm text-slate-400">manage all projects</p>
              </div>
            </div>
            {/* create btn section */}
            <Link
              to={"createproject"}
              className="rounded bg-sky-600 px-4 py-2 font-semibold text-white hover:bg-teal-700"
            >
              Create Project
            </Link>
          </div>
          {/* ================ state cards section ===================*/}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <StatCard />
          </div>
          {/* ======================================================= */}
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
      {/* =================== search and filtter ============================== */}
      {/* =================== Project list in grid and a card ================= */}

      <ProjectsTable />
    </section>
  );
};
