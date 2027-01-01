import { useState } from "react";
import { ApiURL } from "../../api/ApiURL";

interface props {
  id: string;
}

export const useDeleteTask = ({ id }: props) => {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const deleteTask = async (): Promise<boolean> => {
    try {
      setLoading(true);
      const response = await fetch(`${ApiURL}/tasks/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete task");
      }
      return true;
    } catch {
      setError("Aufgabe konnte nicht gelöscht werden.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { deleteTask, error, loading };
};
