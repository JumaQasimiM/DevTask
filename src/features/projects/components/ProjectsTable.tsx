import { useFetch } from "../../../shared/useFetch";
import type { Project } from "../types";
import { Link } from "react-router-dom";

// icons
import { Pencil, Trash2 } from "lucide-react";
const statusStyles: Record<string, string> = {
  Planning: "bg-blue-100 text-blue-700",
  "In Progress": "bg-sky-100 text-sky-700",
  Completed: "bg-green-100 text-green-700",
  "On Hold": "bg-orange-100 text-orange-700",
};

export const ProjectsTable = () => {
  const { data: projects } = useFetch<Project>({
    url: "http://localhost:3001/projects",
  });
  // format date
  const formatDate = (date: string) =>
    new Intl.DateTimeFormat("de-DE").format(new Date(`${date}T00:00:00`));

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
                <Link to={`/app/projects/${item.id}`}>{item.name}</Link>
              </td>

              <td className="px-4 py-4">
                <div className="flex flex-wrap gap-1">
                  {item.memberIds.map((memberId) => (
                    <span
                      key={memberId}
                      className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-700"
                    >
                      {memberId}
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
