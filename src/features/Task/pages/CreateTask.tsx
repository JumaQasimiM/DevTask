import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { useUsers } from "../../auth/hooks/useUsers";
import { useProjects } from "../../projects/hooks/useProjects";
import { Input } from "../../projects/components/Input";
import Select from "../../projects/components/Select";
import { ApiURL } from "../../api/ApiURL";

import type { TaskPriority, TaskStatus } from "../types";

// Form Type
type CreateTaskForm = {
  projectId: string;
  title: string;
  description: string;
  status: TaskStatus | "";
  priority: TaskPriority | "";
  assignedTo: string;
  dueDate: string;
  createdAt: string;
};

// Initial State
const initialForm: CreateTaskForm = {
  projectId: "",
  title: "",
  description: "",
  status: "",
  priority: "",
  assignedTo: "",
  dueDate: "",
  createdAt: "",
};

// Status Options
const statusOptions: { label: string; value: TaskStatus }[] = [
  { label: "In Planung", value: "PLANNING" },
  { label: "Aktiv", value: "ACTIVE" },
  { label: "Pausiert", value: "ON_HOLD" },
  { label: "Abgeschlossen", value: "COMPLETED" },
  { label: "Abgebrochen", value: "CANCELLED" },
];

// Priority Options
const priorityOptions: { label: string; value: TaskPriority }[] = [
  { label: "Low", value: "LOW" },
  { label: "Medium", value: "MEDIUM" },
  { label: "High", value: "HIGH" },
  { label: "Urgent", value: "URGENT" },
];

// Styles
const labelStyle = "font-semibold text-gray-600";

const inputStyle =
  "w-full outline outline-sky-800 py-2 px-3 rounded text-gray-700 focus:outline-2 focus:outline-sky-500";

export const CreateTask = () => {
  // Hooks
  const { users } = useUsers();
  const { projects } = useProjects();
  const navigate = useNavigate();

  // State
  const [form, setForm] = useState<CreateTaskForm>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle Form Change
  const handleChange = <K extends keyof CreateTaskForm>(
    name: K,
    value: CreateTaskForm[K],
  ) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Select Options
  const assignedToOptions = users.map((user) => ({
    label: user.name,
    value: String(user.id),
  }));

  const projectOptions = projects.map((project) => ({
    label: project.name,
    value: String(project.id),
  }));

  // Handle Submit
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validation
    if (
      !form.title.trim() ||
      !form.projectId ||
      !form.status ||
      !form.priority
    ) {
      toast.warning("Please complete all required fields.");
      return;
    }

    if (form.dueDate && form.createdAt && form.dueDate < form.createdAt) {
      toast.warning("Due date must be on or after the Start date.");
      return;
    }

    const newTask = {
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      progress: 0,
    };

    try {
      setIsSubmitting(true);

      const res = await fetch(`${ApiURL}/tasks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newTask),
      });

      if (!res.ok) {
        throw new Error("Failed to create task.");
      }

      toast.success("Task created successfully.");
      navigate("/app/tasks");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to create task.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="m-3 rounded-lg border border-gray-300 shadow">
      {/* Header */}
      <header className="border-b border-gray-200 p-4">
        <h1 className="text-lg font-semibold text-gray-700">Create Task</h1>

        <p className="text-sm text-gray-500">Create and manage a new task.</p>
      </header>

      {/* Form */}
      <div className="p-4">
        <form
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
          onSubmit={handleSubmit}
        >
          {/* Task Title */}
          <Input
            id="title"
            name="title"
            label="Task Title"
            type="text"
            value={form.title}
            style={inputStyle}
            lableStyle={labelStyle}
            placeholder="Task name"
            onChange={(value) => handleChange("title", value)}
          />

          {/* Project */}
          <Select
            id="project"
            name="project"
            label="Project"
            type="single"
            style={inputStyle}
            lableStyle={labelStyle}
            options={projectOptions}
            value={form.projectId}
            onChange={(value) => handleChange("projectId", value as string)}
          />
          {/* Assigned To */}
          <Select
            id="assignedTo"
            name="assignedTo"
            label="Assigned To"
            type="single"
            style={inputStyle}
            lableStyle={labelStyle}
            options={assignedToOptions}
            value={form.assignedTo}
            onChange={(value) => handleChange("assignedTo", value as string)}
          />

          {/* Description */}
          <div className="flex flex-col gap-2 md:col-span-2">
            <label htmlFor="description" className={labelStyle}>
              Description
            </label>

            <textarea
              id="description"
              name="description"
              value={form.description}
              onChange={(e) => handleChange("description", e.target.value)}
              rows={4}
              placeholder="Describe your task..."
              className={inputStyle}
            />
          </div>

          {/* Status */}
          <Select
            id="status"
            name="status"
            label="Status"
            type="single"
            style={inputStyle}
            lableStyle={labelStyle}
            options={statusOptions}
            value={form.status}
            onChange={(value) =>
              handleChange("status", value as TaskStatus | "")
            }
          />

          {/* Priority */}
          <Select
            id="priority"
            name="priority"
            label="Priority"
            type="single"
            style={inputStyle}
            lableStyle={labelStyle}
            options={priorityOptions}
            value={form.priority}
            onChange={(value) =>
              handleChange("priority", value as TaskPriority | "")
            }
          />

          {/* Start Date */}
          <Input
            id="createdAt"
            name="createdAt"
            label="Start Date"
            type="date"
            value={form.createdAt}
            style={inputStyle}
            lableStyle={labelStyle}
            onChange={(value) => handleChange("createdAt", value)}
          />

          {/* Due Date */}
          <Input
            id="dueDate"
            name="dueDate"
            label="Due Date"
            type="date"
            value={form.dueDate}
            style={inputStyle}
            lableStyle={labelStyle}
            onChange={(value) => handleChange("dueDate", value)}
          />

          {/* Buttons */}
          <div className="flex justify-end gap-3 border-t border-gray-200 pt-4 md:col-span-2">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => navigate("/app/tasks")}
              className="rounded-lg border border-gray-300 px-4 py-2 text-gray-600 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-lg bg-sky-800 px-4 py-2 font-semibold text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? "Creating..." : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
