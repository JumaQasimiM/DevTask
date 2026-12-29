// icons
import { Link } from "react-router-dom";
import { Pencil, Trash2, ListTodo, FolderKanban } from "lucide-react";

// hooks
import { useTasks } from "../hook/useTasks";
import { useUsers } from "../../auth/hooks/useUsers";

// images
import avator from "../../../assets/avator.png";

// styles
const statusStyles: Record<string, string> = {
  PLANNING: "bg-blue-100 text-blue-700",
  ACTIVE: "bg-sky-100 text-sky-700",
  ON_HOLD: "bg-orange-100 text-orange-700",
  COMPLETED: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700",
};

export const TasksTable = () => {
  const { tasks } = useTasks();
  const { users } = useUsers();

  // Format date
  const formatDate = (date: string) =>
    new Intl.DateTimeFormat("de-DE").format(new Date(`${date}T00:00:00`));

  return (
    <div className="m-3 overflow-hidden rounded border border-gray-200 bg-white shadow-sm">
      {/* Table Header */}
      <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="rounded bg-blue-100 p-2 text-blue-600">
            <ListTodo className="size-5" />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-800">Tasks</h2>
            <p className="text-sm text-gray-500">Manage and track your tasks</p>
          </div>
        </div>

        <span className="rounded bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
          {tasks.length} Tasks
        </span>
      </div>

      {/* Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[850px] text-sm">
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr className="text-left text-gray-600">
              <th className="px-4 py-4 font-semibold">Nr.</th>
              <th className="px-4 py-4 font-semibold">Task name</th>
              <th className="px-4 py-4 font-semibold">Assigned To</th>
              <th className="px-4 py-4 font-semibold">Start date</th>
              <th className="px-4 py-4 font-semibold">Due date</th>
              <th className="px-4 py-4 font-semibold">Status</th>
              <th className="px-4 py-4 font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {tasks.map((item) => (
              <tr key={item.id} className="transition-colors hover:bg-gray-50">
                {/* Task ID */}
                <td className="px-4 py-4 text-gray-500">
                  {String(item.id).padStart(2, "0")}
                </td>

                {/* Task name */}
                <td className="px-4 py-4 font-semibold text-gray-800">
                  <Link
                    to={`/app/tasks/${item.id}`}
                    className="transition-colors hover:text-blue-600"
                  >
                    {item.title}
                  </Link>
                </td>

                {/* assigned To */}
                <td className="px-4 py-4">
                  {users.find((user) => user.id === item.assignedTo) ? (
                    <div className="flex items-center gap-2">
                      <img
                        src={avator}
                        alt="User avatar"
                        className="size-9 rounded-full object-cover"
                      />

                      <span className="font-medium text-gray-700">
                        {
                          users.find((user) => user.id === item.assignedTo)
                            ?.name
                        }
                      </span>
                    </div>
                  ) : (
                    <span className="text-gray-400">Unassigned</span>
                  )}
                </td>

                {/* Start date */}
                <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                  {formatDate(item.createdAt)}
                </td>

                {/* Due date */}
                <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                  {formatDate(item.dueDate)}
                </td>

                {/* Status */}
                <td className="px-4 py-4">
                  <span
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded px-3 py-1 text-xs font-semibold ${
                      statusStyles[item.status] ?? "bg-gray-100 text-gray-600"
                    }`}
                  >
                    <span className="size-1.5 rounded-full bg-current" />
                    {item.status}
                    {/* {item.status.replaceAll("_", " ")} */}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Task bearbeiten"
                      title="Edit task"
                      className="rounded-lg p-2 text-blue-600 transition-colors hover:bg-blue-100"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      type="button"
                      aria-label="Task löschen"
                      title="Delete task"
                      className="rounded-lg p-2 text-rose-600 transition-colors hover:bg-rose-100"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {/* Empty state */}
            {tasks.length === 0 && (
              <div className="flex flex-col items-center gap-3 py-12">
                <FolderKanban className="size-12 text-gray-300" />

                <h3 className="font-semibold text-gray-600">No Tasks found</h3>

                <Link
                  to="/app/tasks/createTask"
                  className="text-sm font-medium text-sky-700 hover:underline"
                >
                  Create your first task
                </Link>
              </div>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
