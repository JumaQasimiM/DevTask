import { useFetch } from "../../../shared/useFetch";
import { ApiURL } from "../../api/ApiURL";
import type { Users } from "../type";

export const useUsers = () => {
  const { data, error, loading, refetch } = useFetch<Users>({
    url: `${ApiURL}/users`,
  });
  return {
    users: data,
    error,
    loading,
    refetch,
  };
};
