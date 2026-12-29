import { Link } from "react-router-dom";
import { FolderKanban, Pencil, Trash2, Users } from "lucide-react";

import { useProjects } from "../hooks/useProjects";
import { useUsers } from "../../auth/hooks/useUsers";

import avatar from "../../../assets/avator.png";

// Status Styles
const statusStyles: Record<string, string> = {
  PLANNING: "bg-blue-100 text-blue-700",
  ACTIVE: "bg-emerald-100 text-emerald-700",
  ON_HOLD: "bg-amber-100 text-amber-700",
  COMPLETED: "bg-green-100 text-green-700",
  CANCELLED: "bg-rose-100 text-rose-700",
};

// Status Labels
const statusLabels: Record<string, string> = {
  PLANNING: "Planning",
  ACTIVE: "Active",
  ON_HOLD: "On Hold",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

// Table Styles
const thStyle =
  "px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500";

const tdStyle = "px-5 py-4";

export const ProjectsTable = () => {
  const { projects } = useProjects();
  const { users } = useUsers();

  // Format Date
  const formatDate = (date: string) => {
    if (!date) return "—";

    const parsedDate = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return new Intl.DateTimeFormat("de-DE").format(parsedDate);
  };

  return (
    <section className="overflow-hidden rounded border border-gray-200 bg-white shadow-sm">
      {/* Table Header */}
      <div className="flex items-center justify-between border-b border-gray-200 p-5">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Project List</h2>

          <p className="mt-1 text-sm text-gray-500">
            View and manage all your projects.
          </p>
        </div>

        <span className="rounded bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">
          {projects.length} Projects
        </span>
      </div>

      {/* Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[900px] text-sm">
          {/* Table Head */}
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr>
              <th className={thStyle}>ID</th>
              <th className={thStyle}>Project Name</th>
              <th className={thStyle}>Members</th>
              <th className={thStyle}>Start Date</th>
              <th className={thStyle}>Due Date</th>
              <th className={thStyle}>Status</th>
              <th className={thStyle}>Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-gray-100">
            {projects.map((item) => {
              const members = users.filter((user) =>
                item.memberIds.includes(user.id),
              );

              return (
                <tr
                  key={item.id}
                  className="transition-colors hover:bg-sky-50/50"
                >
                  {/* ID */}
                  <td className={`${tdStyle} text-gray-400`}>
                    #{String(item.id).padStart(2, "0")}
                  </td>

                  {/* Project Name */}
                  <td className={tdStyle}>
                    <Link
                      to={`/app/projects/${item.id}`}
                      className="group flex items-center gap-3"
                    >
                      <div className="flex size-10 shrink-0 items-center justify-center rounded bg-sky-100">
                        <FolderKanban className="size-5 text-sky-700" />
                      </div>

                      <span className="font-semibold text-gray-800 transition-colors group-hover:text-sky-700">
                        {item.name}
                      </span>
                    </Link>
                  </td>

                  {/* Members */}
                  <td className={tdStyle}>
                    <div className="flex items-center">
                      {members.slice(0, 3).map((member) => (
                        <img
                          key={member.id}
                          src={avatar}
                          alt={member.name}
                          title={member.name}
                          className="-ml-2 size-9 rounded-full border-2 border-white bg-gray-100 object-cover first:ml-0"
                        />
                      ))}

                      {members.length > 3 && (
                        <span className="-ml-2 flex size-9 items-center justify-center rounded-full border-2 border-white bg-sky-100 text-xs font-semibold text-sky-700">
                          +{members.length - 3}
                        </span>
                      )}

                      {members.length === 0 && (
                        <span className="text-gray-400">No members</span>
                      )}
                    </div>
                  </td>

                  {/* Start Date */}
                  <td className={`${tdStyle} whitespace-nowrap text-gray-600`}>
                    {formatDate(item.startDate)}
                  </td>

                  {/* Due Date */}
                  <td className={`${tdStyle} whitespace-nowrap text-gray-600`}>
                    {formatDate(item.dueDate)}
                  </td>

                  {/* Status */}
                  <td className={tdStyle}>
                    <span
                      className={`inline-flex items-center gap-2 whitespace-nowrap rounded px-3 py-1 text-xs font-semibold ${
                        statusStyles[item.status] ?? "bg-gray-100 text-gray-600"
                      }`}
                    >
                      <span className="size-2 rounded-full bg-current" />

                      {statusLabels[item.status] ?? item.status}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className={tdStyle}>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/app/projects/${item.id}/edit`}
                        aria-label={`Edit ${item.name}`}
                        title="Edit Project"
                        className="flex size-9 items-center justify-center rounded bg-blue-50 text-blue-600 transition-colors hover:bg-blue-100"
                      >
                        <Pencil className="size-4" />
                      </Link>

                      <button
                        type="button"
                        aria-label={`Delete ${item.name}`}
                        title="Delete Project"
                        className="flex size-9 items-center justify-center rounded-lg bg-rose-50 text-rose-600 transition-colors hover:bg-rose-100"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {projects.length === 0 && (
        <div className="flex flex-col items-center gap-3 py-12">
          <FolderKanban className="size-12 text-gray-300" />

          <h3 className="font-semibold text-gray-600">No projects found</h3>

          <Link
            to="/app/projects/createproject"
            className="text-sm font-medium text-sky-700 hover:underline"
          >
            Create your first project
          </Link>
        </div>
      )}
    </section>
  );
};
