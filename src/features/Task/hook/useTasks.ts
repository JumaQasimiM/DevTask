import { useFetch } from "../../../shared/useFetch";
import { ApiURL } from "../../api/ApiURL";
import type { Task } from "../types";

// USE TASKS HOOK
export const useTasks = () => {
  const { data } = useFetch<Task>({ url: `${ApiURL}/tasks` });
  return { tasks: data };
};
