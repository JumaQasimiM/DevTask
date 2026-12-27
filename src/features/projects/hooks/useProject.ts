import { useFetch } from "../../../shared/useFetch";
import { ApiURL } from "../../api/ApiURL";
import type { Project } from "../types";

type GetProject = {
  id: string | undefined;
};
export const useGetProject = ({ id }: GetProject) => {
  const { data: project } = useFetch<Project>({
    url: `${ApiURL}/projects/${id}`,
  });
  return { project };
};
