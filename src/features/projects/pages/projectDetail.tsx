import {
  Circle,
  CalendarDays,
  Users,
  Flame,
  Laptop,
  Pencil,
  Clock,
  User,
  ListTodo,
  UserRound,
  Activity,
  ShieldCheck,
  Flag,
} from "lucide-react";

import { useParams } from "react-router-dom";
import { QuickInfo } from "../components/quick_info";
import { Tabs } from "../components/Tabs";
import { ProjectProgress } from "../components/ProjectProgress";
import { useGetProject } from "../hooks/useProject";
import { useUsers } from "../../auth/hooks/useUsers";
import { useTasks } from "../../Task/hook/useTasks";

export const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();

  // Custom Hooks
  const { project } = useGetProject({ id });
  const { users } = useUsers();
  const { tasks } = useTasks();

  // Project tasks
  const projectTasks = tasks.filter((task) => task.projectId === id);

  // Project members
  const projectMembers = users.filter((user) =>
    project?.memberIds?.includes(user.id),
  );

  // Project manager
  const projectManager = users.find((user) => user.id === project?.ManagerId);

  // Status configuration
  const statusStyles: Record<string, string> = {
    PLANNING: "bg-gray-100 text-gray-700",
    ACTIVE: "bg-blue-100 text-blue-700",
    ON_HOLD: "bg-amber-100 text-amber-700",
    COMPLETED: "bg-green-100 text-green-700",
    CANCELLED: "bg-red-100 text-red-700",
  };

  const statusLabels: Record<string, string> = {
    PLANNING: "In Planung",
    ACTIVE: "Aktiv",
    ON_HOLD: "Pausiert",
    COMPLETED: "Abgeschlossen",
    CANCELLED: "Abgebrochen",
  };

  // Priority configuration
  const priorityStyles: Record<string, string> = {
    LOW: "bg-green-100 text-green-700",
    MEDIUM: "bg-yellow-100 text-yellow-700",
    HIGH: "bg-orange-100 text-orange-700",
    URGENT: "bg-red-100 text-red-700",
  };

  const priorityLabels: Record<string, string> = {
    LOW: "Niedrig",
    MEDIUM: "Mittel",
    HIGH: "Hoch",
    URGENT: "Dringend",
  };

  const detailBadgeStyle =
    "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs sm:text-sm font-medium";

  // Date formatting
  const formatDate = (date?: string) => {
    if (!date) return "Nicht angegeben";

    return new Date(date).toLocaleDateString("de-DE");
  };

  if (!project) {
    return (
      <div className="p-5 text-gray-500">
        Projekt wird geladen oder wurde nicht gefunden.
      </div>
    );
  }

  const tabs = [
    // ================= OVERVIEW =================
    {
      id: "overview",
      label: "Übersicht",
      content: (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Project Progress */}
          {id && <ProjectProgress id={id} />}

          {/* Project Information */}
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
            <h2 className="text-lg font-semibold text-gray-800">
              Projektinformationen
            </h2>

            <p className="mb-5 text-sm text-gray-500">
              Allgemeine Informationen zum Projekt
            </p>

            <div className="flex flex-col gap-5">
              <QuickInfo
                title="Startdatum"
                icon={<CalendarDays className="size-5" />}
                date={formatDate(project.startDate)}
              />

              <QuickInfo
                title="Fälligkeitsdatum"
                icon={<Clock className="size-5" />}
                date={formatDate(project.dueDate)}
              />

              <QuickInfo
                title="Projektleiter"
                icon={<User className="size-5" />}
                date={projectManager?.name ?? "Nicht zugewiesen"}
              />

              <QuickInfo
                title="Teammitglieder"
                icon={<Users className="size-5" />}
                date={
                  projectMembers.map((user) => user.name).join(" - ") ||
                  "Keine Mitglieder"
                }
              />
            </div>
          </div>
        </div>
      ),
    },

    // ================= TASKS =================
    {
      id: "tasks",
      label: "Aufgaben",
      content: (
        <div className="flex flex-col gap-4">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Projektaufgaben
              </h2>

              <p className="text-sm text-gray-500">
                Alle Aufgaben dieses Projekts
              </p>
            </div>

            <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-medium text-sky-800">
              {projectTasks.length} Aufgaben
            </span>
          </div>

          {/* Empty State */}
          {projectTasks.length === 0 && (
            <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-gray-300 p-8 text-center">
              <ListTodo className="size-10 text-gray-400" />

              <p className="font-medium text-gray-700">
                Keine Aufgaben vorhanden
              </p>

              <p className="text-sm text-gray-500">
                Für dieses Projekt wurden noch keine Aufgaben erstellt.
              </p>
            </div>
          )}

          {/* Task Cards */}
          {projectTasks.map((task) => {
            const assignedUser = users.find(
              (user) => user.id === task.assignedTo,
            );

            return (
              <div
                key={task.id}
                className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:border-sky-300 hover:shadow-md sm:p-5"
              >
                {/* Task Header */}
                <div className="flex items-start gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-800">
                    <ListTodo className="size-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="break-words font-semibold text-gray-900">
                      {task.title}
                    </h3>

                    <p className="mt-1 break-words text-sm text-gray-500">
                      {task.description}
                    </p>
                  </div>
                </div>

                {/* Status and Priority */}
                <div className="mt-4 flex flex-wrap gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      statusStyles[task.status]
                    }`}
                  >
                    {statusLabels[task.status] ?? task.status}
                  </span>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${
                      priorityStyles[task.priority]
                    }`}
                  >
                    <Flag className="size-3" />
                    {priorityLabels[task.priority] ?? task.priority}
                  </span>
                </div>

                {/* Task Footer */}
                <div className="mt-4 flex flex-col gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  {/* Assigned User */}
                  <div className="flex items-center gap-2">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-800">
                      <UserRound className="size-4" />
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">Zugewiesen an</p>

                      <p className="text-sm font-medium text-gray-700">
                        {assignedUser?.name ?? "Nicht zugewiesen"}
                      </p>
                    </div>
                  </div>

                  {/* Due Date */}
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <CalendarDays className="size-4" />
                    <span>Fällig: {formatDate(task.dueDate)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ),
    },

    // ================= MEMBERS =================
    {
      id: "members",
      label: "Mitglieder",
      content: (
        <div className="flex flex-col gap-5">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Projektmitglieder
              </h2>

              <p className="text-sm text-gray-500">
                Alle Mitarbeiter dieses Projekts
              </p>
            </div>

            <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-medium text-sky-800">
              {projectMembers.length} Mitglieder
            </span>
          </div>

          {/* Project Manager */}
          {projectManager && (
            <div className="rounded-xl border border-sky-200 bg-sky-50 p-4 sm:p-5">
              <div className="mb-3 flex items-center gap-2 text-sky-800">
                <ShieldCheck className="size-5" />

                <h3 className="font-semibold">Projektleiter</h3>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-sky-700 text-white">
                  <UserRound className="size-6" />
                </div>

                <div className="min-w-0">
                  <h4 className="break-words font-semibold text-gray-900">
                    {projectManager.name}
                  </h4>

                  <p className="text-sm text-sky-700">Projektleiter</p>
                </div>
              </div>
            </div>
          )}

          {/* Empty State */}
          {projectMembers.length === 0 && (
            <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-gray-300 p-8 text-center">
              <Users className="size-10 text-gray-400" />

              <p className="font-medium text-gray-700">
                Keine Mitglieder vorhanden
              </p>

              <p className="text-sm text-gray-500">
                Diesem Projekt wurden noch keine Mitglieder zugewiesen.
              </p>
            </div>
          )}

          {/* Member Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {projectMembers.map((member) => (
              <div
                key={member.id}
                className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:border-sky-300 hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-800">
                    <UserRound className="size-6" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="break-words font-semibold text-gray-900">
                      {member.name}
                    </h3>

                    <p className="text-sm text-gray-500">Projektmitglied</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-gray-100 pt-3 text-sm text-gray-500">
                  <ListTodo className="size-4 shrink-0" />

                  <span>
                    {
                      projectTasks.filter(
                        (task) => task.assignedTo === member.id,
                      ).length
                    }{" "}
                    Aufgaben
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
    },

    // ================= ACTIVITY =================
    {
      id: "activity",
      label: "Aktivitäten",
      content: (
        <div className="flex flex-col gap-5">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Letzte Aktivitäten
            </h2>

            <p className="text-sm text-gray-500">
              Zuletzt erstellte Projektaufgaben
            </p>
          </div>

          {projectTasks.length === 0 && (
            <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-gray-300 p-8 text-center">
              <Activity className="size-10 text-gray-400" />

              <p className="text-sm text-gray-500">
                Keine Aktivitäten vorhanden.
              </p>
            </div>
          )}

          {/* Activity Timeline */}
          <div className="flex flex-col">
            {[...projectTasks]
              .sort(
                (a, b) =>
                  new Date(b.createdAt).getTime() -
                  new Date(a.createdAt).getTime(),
              )
              .map((task) => (
                <div key={task.id} className="flex gap-3">
                  {/* Timeline Icon */}
                  <div className="flex flex-col items-center">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-800">
                      <ListTodo className="size-5" />
                    </div>

                    <div className="w-px flex-1 bg-gray-400" />
                  </div>

                  {/* Activity Content */}
                  <div className="min-w-0 flex-1 pb-5">
                    <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                      <p className="break-words text-sm text-gray-700">
                        Aufgabe{" "}
                        <span className="font-semibold text-gray-900">
                          {task.title}
                        </span>{" "}
                        wurde erstellt.
                      </p>

                      <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                        <CalendarDays className="size-4" />
                        {formatDate(task.createdAt)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      ),
    },
  ];

  return (
    <section className="min-w-0 space-y-5 md:p-4">
      {/* Project Header */}
      <header className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Project Information */}
          <div className="flex min-w-0 items-start gap-3 sm:gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-sky-600 sm:size-14">
              <Laptop className="size-6 text-white sm:size-8" />
            </div>

            <div className="min-w-0">
              <h1 className="break-words text-lg font-bold text-gray-900 sm:text-2xl">
                {project.name}
              </h1>

              <p className="mt-1 break-words text-sm text-gray-500">
                {project.description}
              </p>
            </div>
          </div>

          {/* Edit Button */}
          <button
            type="button"
            className="flex items-center justify-center gap-2 rounded-lg bg-sky-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sky-800"
          >
            <Pencil className="size-4" />
            Projekt bearbeiten
          </button>
        </div>

        {/* Project Badges */}
        <div className="mt-5 flex flex-wrap items-center gap-2 sm:gap-3">
          <span
            className={`${detailBadgeStyle} ${statusStyles[project.status]}`}
          >
            <Circle className="size-3 fill-current" />
            {statusLabels[project.status] ?? project.status}
          </span>

          <span
            className={`${detailBadgeStyle} ${
              priorityStyles[project.priority]
            }`}
          >
            <Flame className="size-4" />
            {priorityLabels[project.priority] ?? project.priority}
          </span>

          <span className={`${detailBadgeStyle} bg-gray-100 text-gray-700`}>
            <CalendarDays className="size-4" />
            Fällig: {formatDate(project.dueDate)}
          </span>

          <span className={`${detailBadgeStyle} bg-gray-100 text-gray-700`}>
            <Users className="size-4" />
            {projectMembers.length} Mitglieder
          </span>

          <span className={`${detailBadgeStyle} bg-gray-100 text-gray-700`}>
            <ListTodo className="size-4" />
            {projectTasks.length} Aufgaben
          </span>
        </div>
      </header>

      {/* Project Tabs */}
      <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-3 shadow-sm sm:p-5">
        <Tabs tabs={tabs} />
      </div>
    </section>
  );
};
