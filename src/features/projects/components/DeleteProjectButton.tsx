import { toast } from "react-toastify";
import { useDeleteProject } from "../hooks/useDelete";
import { Trash2 } from "lucide-react";

interface Props {
  id: string;
}
export const DeleteProjectButton = ({ id }: Props) => {
  const { deleteProject, loading } = useDeleteProject({ id });

  const handleDelete = async () => {
    if (!window.confirm("Möchten Sie dieses Projekt wirklich löschen?")) {
      return;
    }
    const success = await deleteProject(); // return boolean
    if (success) {
      toast.success("Projekt erfolgreich gelöscht!");
    } else {
      toast.error("Fehler beim Löschen des Projekts.");
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      title="Projekt löschen"
      className="rounded-lg p-2 text-red-600 transition
                 hover:bg-red-50 disabled:opacity-50"
    >
      {" "}
      <Trash2 size={18} />
    </button>
  );
};
