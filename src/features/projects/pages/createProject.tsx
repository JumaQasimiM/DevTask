import React, { useState } from "react";
import { Input } from "../components/Input";
import Select from "../components/Select";
import type { ProjectPriority, ProjectStatus } from "../types";
import { useUsers } from "../../auth/hooks/useUsers";
import { ApiURL } from "../../api/ApiURL";
import { useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

// Form Type
type CreateProjectForm = {
  name: string;
  description: string;
  technologies: string[];
  memberIds: string[];
  ManagerId: string;
  category: string;
  priority: ProjectPriority | "";
  status: ProjectStatus | "";
  startDate: string;
  dueDate: string;
};

// Initial State
const initialForm: CreateProjectForm = {
  name: "",
  description: "",
  technologies: [],
  memberIds: [],
  ManagerId: "",
  category: "",
  priority: "",
  status: "",
  startDate: "",
  dueDate: "",
};

const CreateProject = () => {
  // Hooks
  const { users } = useUsers();
  const navigate = useNavigate();

  // State
  const [form, setForm] = useState<CreateProjectForm>(initialForm);

  // Styles
  const labelStyle = "font-semibold text-gray-600";

  const inputStyle =
    "w-full outline outline-sky-800 py-2 px-3 rounded text-gray-700 focus:outline-2 focus:outline-sky-500";

  // Handle Input Change
  const handleChange = (name: keyof CreateProjectForm, value: string) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle Select Change
  const handleSelectChange = <K extends keyof CreateProjectForm>(
    name: K,
    value: CreateProjectForm[K],
  ) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Technologies
  const technologyOptions = [
    { label: "HTML5", value: "html" },
    { label: "CSS", value: "css" },
    { label: "JavaScript", value: "js" },
    { label: "TypeScript", value: "ts" },
    { label: "React", value: "react" },
    { label: "Java", value: "java" },
    { label: "Spring Boot", value: "spring" },
    { label: "Python", value: "python" },
    { label: "MySQL", value: "mysql" },
  ];

  // Team Members
  const teamMembersOptions = users.map((user) => ({
    label: user.name,
    value: user.id,
  }));

  // Categories
  const categoryOptions = [
    { label: "Backend Development", value: "BACKEND_DEVELOPMENT" },
    { label: "Frontend Development", value: "FRONTEND_DEVELOPMENT" },
    { label: "Desktop Application", value: "DESKTOP_APPLICATION" },

    { label: "Database Development", value: "DATABASE_DEVELOPMENT" },
    { label: "UI/UX Design", value: "UI_UX_DESIGN" },
    { label: "API Development", value: "API_DEVELOPMENT" },
    { label: "E-Commerce", value: "E_COMMERCE" },
    { label: "Other", value: "OTHER" },
  ];

  // Status
  const statusOptions = [
    { label: "In Planung", value: "PLANNING" },
    { label: "Aktiv", value: "ACTIVE" },
    { label: "Pausiert", value: "ON_HOLD" },
    { label: "Abgeschlossen", value: "COMPLETED" },
    { label: "Abgebrochen", value: "CANCELLED" },
  ];

  // Priority
  const priorityOptions = [
    { label: "Low", value: "LOW" },
    { label: "Medium", value: "MEDIUM" },
    { label: "High", value: "HIGH" },
    { label: "Urgent", value: "URGENT" },
  ];

  // Handle Submit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name.trim() || !form.status || !form.priority) {
      toast.warning("Please complete all required fields.");
      return;
    }

    if (form.dueDate && form.startDate && form.dueDate < form.startDate) {
      toast.warning("Due date must be on or after the start date.");
      return;
    }

    const newProject = {
      ...form,
      progress: 0,
    };

    console.log("New Project:", newProject);

    //  Send POST request to API
    try {
      const res = await fetch(`${ApiURL}/projects`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProject),
      });
      if (!res.ok) {
        throw new Error("Failed to create project");
      }

      toast.success("project created ");
      navigate("/app/projects");
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Failed to create project");
      }
    }
  };

  // Reset Form
  const handleReset = () => {
    setForm(initialForm);
  };

  return (
    <section className="m-3 rounded border border-gray-300 shadow">
      {/* Header */}
      <div className="border-b border-gray-200 p-4">
        <h1 className="text-lg font-semibold text-gray-700">Create Project</h1>

        <p className="text-sm text-gray-500">
          Create and manage a new project.
        </p>
      </div>

      {/* Form */}
      <div className="p-4">
        <form
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
          onSubmit={handleSubmit}
        >
          {/* Project Title */}
          <Input
            id="name"
            name="name"
            label="Project Title"
            type="text"
            value={form.name}
            style={inputStyle}
            lableStyle={labelStyle}
            placeholder="Project name"
            onChange={(value) => handleChange("name", value)}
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
              placeholder="Describe your project..."
              className={inputStyle}
            />
          </div>

          {/* Team Members */}
          <Select
            id="memberIds"
            name="memberIds"
            label="Team Members"
            type="multiple"
            style={inputStyle}
            lableStyle={labelStyle}
            options={teamMembersOptions}
            value={form.memberIds}
            onChange={(value) =>
              handleSelectChange("memberIds", value as string[])
            }
          />

          {/* Technologies */}
          <Select
            id="technologies"
            name="technologies"
            label="Technologies"
            type="multiple"
            value={form.technologies}
            style={inputStyle}
            lableStyle={labelStyle}
            options={technologyOptions}
            onChange={(value) =>
              handleSelectChange("technologies", value as string[])
            }
          />

          {/* Project Manager */}
          <Select
            id="ManagerId"
            name="ManagerId"
            label="Project Manager"
            type="single"
            style={inputStyle}
            lableStyle={labelStyle}
            options={teamMembersOptions}
            value={form.ManagerId}
            onChange={(value) =>
              handleSelectChange("ManagerId", value as string)
            }
          />

          {/* Category */}
          <Select
            id="category"
            name="category"
            label="Category"
            type="single"
            style={inputStyle}
            lableStyle={labelStyle}
            options={categoryOptions}
            value={form.category}
            onChange={(value) =>
              handleSelectChange("category", value as string)
            }
          />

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
              handleSelectChange("status", value as ProjectStatus)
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
              handleSelectChange("priority", value as ProjectPriority)
            }
          />

          {/* Start Date */}
          <Input
            id="startDate"
            name="startDate"
            label="Start Date"
            lableStyle={labelStyle}
            style={inputStyle}
            type="date"
            value={form.startDate}
            onChange={(value) => handleChange("startDate", value)}
          />

          {/* Due Date */}
          <Input
            id="dueDate"
            name="dueDate"
            label="Due Date"
            lableStyle={labelStyle}
            style={inputStyle}
            type="date"
            value={form.dueDate}
            onChange={(value) => handleChange("dueDate", value)}
          />

          {/* Buttons */}
          <div className="flex justify-end gap-3 border-t border-gray-200 pt-4 md:col-span-2">
            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg border border-gray-300 px-4 py-2 text-gray-600 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded bg-sky-800 px-4 py-2 font-semibold text-white hover:bg-teal-700"
            >
              Create Project
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default CreateProject;
