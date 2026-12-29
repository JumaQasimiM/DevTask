import {
  Users,
  Plus,
  FolderKanban,
  Crown,
  ArrowUpRight,
  CalendarDays,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useTeams } from "../Hook/useTeam";
import { useUsers } from "../../auth/hooks/useUsers";

export const Team = () => {
  // Hooks
  const { teams } = useTeams();
  const { users } = useUsers();

  // Status styles
  const statusStyles: Record<string, string> = {
    ACTIVE: "bg-green-100 text-green-700",
    INACTIVE: "bg-gray-100 text-gray-600",
    ON_HOLD: "bg-yellow-100 text-yellow-700",
  };

  return (
    <section className="space-y-6 p-4 md:p-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Teams</h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage your teams, members and projects.
          </p>
        </div>

        <Link
          to="/app/teams/create"
          className="inline-flex items-center justify-center gap-2
                     rounded bg-sky-600 px-5 py-2.5
                     text-sm font-medium text-white
                     transition hover:bg-teal-700"
        >
          <Plus size={18} />
          Create Team
        </Link>
      </div>

      {/* Team Count */}
      <div className="flex items-center gap-3 ">
        <div
          className="flex h-11 w-11 items-center justify-center
                        rounded bg-blue-100 text-blue-600"
        >
          <Users size={22} />
        </div>

        <div>
          <p className="text-sm text-gray-500">Total Teams</p>

          <p className="text-xl font-bold text-gray-900">{teams.length}</p>
        </div>
      </div>

      {/* Empty State */}
      {teams.length === 0 && (
        <div
          className="rounded-2xl border border-dashed
                        border-gray-300 bg-white p-10 text-center"
        >
          <Users size={40} className="mx-auto mb-4 text-gray-400" />

          <h2 className="text-lg font-semibold text-gray-800">
            No teams found
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Create your first team to get started.
          </p>

          <Link
            to="/app/teams/create"
            className="mt-4 inline-flex items-center gap-2
                       rounded-lg bg-blue-600 px-4 py-2
                       text-sm text-white hover:bg-blue-700"
          >
            <Plus size={16} />
            Create Team
          </Link>
        </div>
      )}

      {/* Teams Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {teams.map((team) => {
          // Leader
          const leader = users.find((user) => user.id === team.leaderId);
          // Members
          const members = users.filter((user) =>
            team.memberIds.includes(user.id),
          );

          return (
            <article
              key={team.id}
              className="rounded border border-gray-200
                         bg-white p-5 shadow-sm transition
                         hover:-translate-y-1 hover:shadow-md"
            >
              {/* Team Header */}
              <div className="flex items-start justify-between">
                <div
                  className="flex h-12 w-12 items-center justify-center
                                rounded bg-blue-100 text-blue-600"
                >
                  <Users size={24} />
                </div>

                <span
                  className={`rounded px-3 py-1 text-xs font-semibold
                    ${statusStyles[team.status]}`}
                >
                  {/* ON_HOLD => ON HOLD */}
                  {team.status.replace("_", " ")}
                </span>
              </div>

              {/* Team Information */}
              <div className="mt-4">
                <h2 className="text-lg font-bold text-gray-900">{team.name}</h2>

                <p className="mt-1 line-clamp-2 text-sm text-gray-500">
                  {team.description}
                </p>
              </div>

              {/* Team Leader */}
              <div
                className="mt-5 flex items-center gap-3
                              rounded bg-gray-100 p-3"
              >
                <div
                  className="flex h-9 w-9 items-center justify-center
                                rounded-full bg-amber-200 text-amber-600"
                >
                  <Crown size={18} />
                </div>

                <div>
                  <p className="text-xs text-gray-500">Team Leader</p>

                  <p className="text-sm font-semibold text-gray-800">
                    {leader?.name ?? "Unknown"}
                  </p>
                </div>
              </div>

              {/* Team Members */}
              <div className="mt-5">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-700">Members</p>

                  <span className="text-xs text-gray-500">
                    {members.length} members
                  </span>
                </div>

                <div className="flex items-center -space-x-2">
                  {members.slice(0, 4).map((member) => (
                    <div
                      key={member.id}
                      title={member.name}
                      className="flex h-9 w-9 items-center justify-center
                                 rounded-full border-2 border-white
                                 bg-blue-100 text-xs font-semibold
                                 text-blue-700"
                    >
                      {member.name.charAt(0).toUpperCase()}
                    </div>
                  ))}

                  {members.length > 4 && (
                    <div
                      className="flex h-9 w-9 items-center justify-center
                                    rounded-full border-2 border-white
                                    bg-gray-200 text-xs font-medium"
                    >
                      +{members.length - 4}
                    </div>
                  )}
                </div>
              </div>

              {/* Team Statistics */}
              <div
                className="mt-5 flex items-center gap-2
                              text-sm text-gray-600"
              >
                <FolderKanban size={17} className="text-blue-600" />

                <span>{team.projectIds.length} Projects</span>
              </div>

              {/* Card Footer */}
              <div
                className="mt-5 flex items-center justify-between
                              border-t border-gray-100 pt-4"
              >
                <div
                  className="flex items-center gap-1.5
                                text-xs text-gray-500"
                >
                  <CalendarDays size={15} />

                  {new Date(team.createdAt).toLocaleDateString("de-DE")}
                </div>

                <Link
                  to={`/app/teams/${team.id}`}
                  className="inline-flex items-center gap-1
                             text-sm font-medium text-blue-600
                             hover:text-blue-800"
                >
                  Details
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
