import { useFetch } from "../../../shared/useFetch";
import { ApiURL } from "../../api/ApiURL";
import type { Team } from "../types";

export const useTeams = () => {
  const { data } = useFetch<Team>({ url: `${ApiURL}/teams` });
  return { teams: data };
};
