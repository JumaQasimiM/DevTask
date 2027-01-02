import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

import { ChartNoAxesCombined, ListTodo } from "lucide-react";

import { useTasks } from "../../Task/hook/useTasks";

// Props
interface Props {
  id: string;
}

export const ProjectProgress = ({ id }: Props) => {
  // Hook
  const { tasks } = useTasks();

  // Get tasks by project ID
  const projectTasks = tasks.filter((task) => task.projectId === id);

  // Total tasks
  const totalTasks = projectTasks.length;

  // Task status
  const completed = projectTasks.filter(
    (task) => task.status === "COMPLETED",
  ).length;

  const planning = projectTasks.filter(
    (task) => task.status === "PLANNING",
  ).length;

  const cancelled = projectTasks.filter(
    (task) => task.status === "CANCELLED",
  ).length;

  const onHold = projectTasks.filter(
    (task) => task.status === "ON_HOLD",
  ).length;

  // Calculate percentage
  const percentage =
    totalTasks > 0 ? Math.round((completed / totalTasks) * 100) : 0;

  // Chart data
  const data = [
    {
      name: "Completed",
      value: completed,
      color: "#10b981",
    },
    {
      name: "Planning",
      value: planning,
      color: "#3b82f6",
    },
    {
      name: "On Hold",
      value: onHold,
      color: "#f59e0b",
    },
    {
      name: "Cancelled",
      value: cancelled,
      color: "#ef4444",
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <ChartNoAxesCombined size={22} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Project Progress
            </h2>

            <p className="text-sm text-slate-500">Task completion overview</p>
          </div>
        </div>
      </div>

      {/* Donut Chart */}
      <div className="relative mx-auto h-60 w-full">
        {totalTasks > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data.filter((item) => item.value > 0)}
                dataKey="value"
                nameKey="name"
                innerRadius={75}
                outerRadius={100}
                paddingAngle={4}
                cornerRadius={8}
                stroke="none"
              >
                {data
                  .filter((item) => item.value > 0)
                  .map((item) => (
                    <Cell key={item.name} fill={item.color} />
                  ))}
              </Pie>

              <Tooltip
                contentStyle={{
                  borderRadius: "8px",
                  border: "1px solid #e2e8f0",
                  backgroundColor: "#ffffff",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            No tasks found
          </div>
        )}

        {/* Center Content */}
        {totalTasks > 0 && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold tracking-tight text-slate-800">
              {percentage}%
            </span>

            <span className="mt-1 text-sm font-medium text-slate-500">
              Completed
            </span>
          </div>
        )}
      </div>

      {/* Total Tasks */}
      <div className="my-5 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
        <div className="flex items-center gap-2 text-slate-600">
          <ListTodo size={18} />
          <span className="text-sm font-medium">Total Tasks</span>
        </div>

        <span className="text-lg font-bold text-slate-800">{totalTasks}</span>
      </div>

      {/* Status Overview */}
      <div className="space-y-4">
        {data.map((item) => {
          const percent =
            totalTasks > 0 ? Math.round((item.value / totalTasks) * 100) : 0;

          return (
            <div key={item.name}>
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="size-3 rounded-full"
                    style={{
                      backgroundColor: item.color,
                    }}
                  />

                  <span className="text-sm font-medium text-slate-600">
                    {item.name}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-slate-800">
                    {item.value}
                  </span>

                  <span className="text-xs text-slate-400">({percent}%)</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${percent}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
