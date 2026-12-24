import { useProjects } from "./useProjects";

export const useLineChart = () => {
  const { projects, error, loading, refetch } = useProjects();

  return { projects, error, loading, refetch };
};
