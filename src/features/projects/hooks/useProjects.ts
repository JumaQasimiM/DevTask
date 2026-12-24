// ================
// Get projects
// ================

import { useFetch } from "../../../shared/useFetch";
import { ApiURL } from "../../api/ApiURL";
import type { Project } from "../types";

export const useProjects = () => {
  const { data, error, loading, refetch } = useFetch<Project>({
    url: `${ApiURL}/projects`,
  });

  return {
    projects: data,
    error,
    loading,
    refetch,
    totalProjects: data.length,
  };
};

// total projects

export const useProjectsStatus = () => {
  const { data } = useFetch<Project>({
    url: `${ApiURL}/projects`,
  });

  const projectStats = data.reduce(
    (stats, project) => {
      stats[project.status]++;

      return stats;
    },
    {
      PLANNING: 0,
      ACTIVE: 0,
      COMPLETED: 0,
      CANCELLED: 0,
      ON_HOLD: 0,
    },
  );
  return { projectStats };
};
