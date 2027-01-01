import { useState } from "react";
import { ApiURL } from "../../api/ApiURL";

interface DeleteProjectProps {
  id: string;
}

export const useDeleteProject = ({ id }: DeleteProjectProps) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const deleteProject = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${ApiURL}/projects/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete project");
      }

      return true;
    } catch {
      setError("Projekt konnte nicht gelöscht werden.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { deleteProject, loading, error };
};
