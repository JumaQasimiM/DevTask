import { FolderKanban, Pencil, Trash2 } from "lucide-react";

import StatCard from "../features/dashboard/components/StatCard";
import { Link } from "react-router-dom";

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
            <Link
              to={"createproject"}
              className="rounded bg-sky-600 px-4 py-2 font-semibold text-white hover:bg-teal-700"
            >
              create project
            </Link>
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
      {/* =================== search and filtter ============================== */}
      {/* =================== Project list in grid and a card ================= */}

      <ProjectsTable />
    </section>
  );
};

export default Projects;

// project list
// export interface Project {
//   id: number;
//   title: string;
//   description: string;
//   members: string[];
//   startDate: string;
//   dueDate: string;
//   status: "Planning" | "In Progress" | "Completed" | "On Hold";
//   progress: number;
//   totalTasks: number;
//   completedTasks: number;
// }

// export const projects: Project[] = [
const projects = [
  {
    id: 1,
    title: "Java-Anwendung",
    description: "Entwicklung einer Desktop-Anwendung mit Java.",
    members: ["Ali", "Mohammad", "Sara"],
    startDate: "2026-11-24",
    dueDate: "2026-12-20",
    status: "In Bearbeitung",
    progress: 65,
    totalTasks: 20,
    completedTasks: 13,
  },
  {
    id: 2,
    title: "Website-Redesign",
    description: "Modernisierung der Unternehmenswebsite.",
    members: ["Mohammad", "Ahmad"],
    startDate: "2026-11-01",
    dueDate: "2026-12-15",
    status: "In Bearbeitung",
    progress: 75,
    totalTasks: 20,
    completedTasks: 15,
  },
  {
    id: 3,
    title: "Dashboard-Anwendung",
    description:
      "Entwicklung einer Aufgabenverwaltung mit React und TypeScript.",
    members: ["Ali", "Sara"],
    startDate: "2026-12-01",
    dueDate: "2027-01-20",
    status: "In Planung",
    progress: 30,
    totalTasks: 20,
    completedTasks: 6,
  },
  {
    id: 4,
    title: "Marketingkampagne",
    description: "Planung und Umsetzung einer neuen Marketingkampagne.",
    members: ["Ahmad", "Sara", "Ali"],
    startDate: "2026-10-01",
    dueDate: "2026-11-30",
    status: "Abgeschlossen",
    progress: 100,
    totalTasks: 25,
    completedTasks: 25,
  },
  {
    id: 5,
    title: "API-Integration",
    description: "Integration einer REST-API in die Anwendung.",
    members: ["Mohammad", "Ali"],
    startDate: "2026-11-15",
    dueDate: "2026-12-31",
    status: "Pausiert",
    progress: 45,
    totalTasks: 20,
    completedTasks: 9,
  },
];
const formatDate = (date: string) =>
  new Intl.DateTimeFormat("de-DE").format(new Date(`${date}T00:00:00`));

const statusStyles: Record<string, string> = {
  "In Planung": "bg-blue-100 text-blue-700",
  "In Bearbeitung": "bg-teal-100 text-teal-700",
  Abgeschlossen: "bg-green-100 text-green-700",
  Pausiert: "bg-orange-100 text-orange-700",
};

const ProjectsTable = () => {
  return (
    <div className="m-3 w-full min-w-0 overflow-x-auto rounded border border-gray-300  shadow">
      <table className="w-full min-w-[850px] text-sm">
        <thead className="border-b border-gray-200 bg-gray-50">
          <tr className="text-left text-gray-600">
            <th className="px-4 py-4 font-semibold">Nr.</th>
            <th className="px-4 py-4 font-semibold">Project name</th>
            <th className="px-4 py-4 font-semibold">members</th>
            <th className="px-4 py-4 font-semibold">Start date</th>
            <th className="px-4 py-4 font-semibold">due date</th>
            <th className="px-4 py-4 font-semibold">Status</th>
            <th className="px-4 py-4 font-semibold">action</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {projects.map((item) => (
            <tr key={item.id} className="transition-colors hover:bg-gray-200">
              <td className="px-4 py-4 text-gray-500">
                {String(item.id).padStart(2, "0")}
              </td>

              <td className="px-4 py-4 font-semibold text-gray-800">
                {item.title}
              </td>

              <td className="px-4 py-4">
                <div className="flex flex-wrap gap-1">
                  {item.members.map((member) => (
                    <span
                      key={member}
                      className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-700"
                    >
                      {member}
                    </span>
                  ))}
                </div>
              </td>

              <td className="px-4 py-4 whitespace-nowrap text-gray-600">
                {formatDate(item.startDate)}
              </td>

              <td className="px-4 py-4 whitespace-nowrap text-gray-600">
                {formatDate(item.dueDate)}
              </td>

              <td className="px-4 py-4">
                <span
                  className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                    statusStyles[item.status] ?? "bg-gray-100 text-gray-600"
                  }`}
                >
                  {item.status}
                </span>
              </td>

              <td className="px-4 py-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Projekt bearbeiten"
                    className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    type="button"
                    aria-label="Projekt löschen"
                    className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
