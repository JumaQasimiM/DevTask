import { toast } from "react-toastify";
import { useDeleteTask } from "../hook/useDeleteTask";
import { Trash2 } from "lucide-react";

interface Props {
  id: string;
}
export const DeleteTaskButton = ({ id }: Props) => {
  //HOOK
  const { deleteTask, loading } = useDeleteTask({ id });

  const handleDelete = async () => {
    if (!window.confirm("Möchten Sie dieses Aufgabe wirklich löschen?")) {
      return;
    }
    const success = await deleteTask(); // Gibt einen Boolean-Wert zurück.
    if (success) {
      toast.success("Aufgabe erfolgreich gelöscht!");
    } else {
      toast.error("Fehler beim Löschen die Aufgabe.");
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
