import { useState } from "react";
import { Input } from "../features/projects/components/Input";
import Select from "../features/projects/components/Select";
import type {
  ProjectPriority,
  ProjectStatus,
} from "../features/projects/types";

const CreateProject = () => {
  const labelStyle = "font-semibold text-gray-600";
  const inputStyle =
    "w-full outline outline-sky-800 py-2 px-3 rounded text-gray-700 focus:outline-2 focus:outline-sky-500";
  const [name, setname] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [technologies, setTechnologies] = useState<string[]>([]);
  const [teamMembers, setTeamMembers] = useState<string[]>([]);
  const [projectManager, setProjectManager] = useState<string>("");
  const [category, setCategory] = useState<string>("");
  const [projectStatus, setProjectStatus] = useState<ProjectStatus>("ACTIVE");

  const [projectPriority, setProjectPriority] =
    useState<ProjectPriority>("MEDIUM");

  const [startDate, setStartDate] = useState<string>("");
  const [dueDate, setDueDate] = useState<string>("");

  // Technologies
  const technologyOptions = [
    { label: "HTML5", value: "html" },
    { label: "CSS", value: "css" },
    { label: "JavaScript", value: "js" },
    { label: "React", value: "react" },
    { label: "Spring", value: "spring" },
  ];
  // Members
  const teamMembersOptions = [
    { label: "Juma", value: "juma" },
    { label: "Lukas", value: "lukas" },
    { label: "Martin", value: "martin" },
    { label: "Mohammad", value: "mohmmad" },
  ];
  //Categories
  const categoryOptions = [
    { label: "Web Development", value: "WEB_DEVELOPMENT" },
    { label: "Mobile Development", value: "MOBILE_DEVELOPMENT" },
    { label: "Backend Development", value: "BACKEND_DEVELOPMENT" },
    { label: "Frontend Development", value: "FRONTEND_DEVELOPMENT" },
    { label: "Desktop Application", value: "DESKTOP_APPLICATION" },
    { label: "AI & Machine Learning", value: "AI_ML" },
    { label: "Data Science", value: "DATA_SCIENCE" },
    { label: "Cloud Computing", value: "CLOUD_COMPUTING" },
    { label: "DevOps", value: "DEVOPS" },
    { label: "Database Development", value: "DATABASE_DEVELOPMENT" },
    { label: "UI/UX Design", value: "UI_UX_DESIGN" },
    { label: "API Development", value: "API_DEVELOPMENT" },
    { label: "E-Commerce", value: "E_COMMERCE" },
    { label: "Other", value: "OTHER" },
  ];
  // status
  const statusOptions = [
    { label: "In Planung", value: "PLANNING" },
    { label: "Aktiv", value: "ACTIVE" },
    { label: "Pausiert", value: "ON_HOLD" },
    { label: "Abgeschlossen", value: "COMPLETED" },
    { label: "Abgebrochen", value: "CANCELLED" },
  ];

  //Priority
  const priorityOptions = [
    { label: "Low", value: "LOW" },
    { label: "Medium", value: "MEDIUM" },
    { label: "High", value: "HIGH" },
    { label: "Urgent", value: "URGENT" },
  ];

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
        <form className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Title */}
          <Input
            id="title"
            name="title"
            label="Project Title"
            type="text"
            value={name}
            style={inputStyle}
            lableStyle={labelStyle}
            placeholder="Project name"
            onChange={setname}
          />

          {/* Description */}
          <div className="flex flex-col gap-2 md:col-span-2">
            <label htmlFor="description" className={labelStyle}>
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={description}
              onChange={(description) =>
                setDescription(description.target.value)
              }
              rows={4}
              placeholder="Describe your project..."
              className={inputStyle}
            />
          </div>

          {/* Members */}

          <Select
            id="teamMembers"
            name="teamMembers"
            label="Team Members"
            type="multiple"
            style={inputStyle}
            lableStyle={labelStyle}
            options={teamMembersOptions}
            value={teamMembers}
            onChange={(value) => setTeamMembers(value as string[])}
          />
          {/* Technologies */}
          <Select
            id="technologies"
            name="technologies"
            label="Technologies"
            type="multiple"
            value={technologies}
            style={inputStyle}
            lableStyle={labelStyle}
            options={technologyOptions}
            onChange={(value) => setTechnologies(value as string[])}
          />
          {/* project manager */}
          <Select
            id="projectManager"
            name="projectManager"
            label="Project Manager"
            type="single"
            style={inputStyle}
            lableStyle={labelStyle}
            options={teamMembersOptions}
            value={projectManager}
            onChange={(value) => setProjectManager(value as string)}
          />
          {/* category */}
          <Select
            id="category"
            name="category"
            label="Categories"
            style={inputStyle}
            lableStyle={labelStyle}
            type="single"
            options={categoryOptions}
            value={category}
            onChange={(category) => setCategory(category as string)}
          />
          {/* Status */}
          <Select
            id="projectStatus"
            name="projectStatus"
            label="Status"
            type="single"
            style={inputStyle}
            lableStyle={labelStyle}
            options={statusOptions}
            value={projectStatus}
            onChange={(status) => setProjectStatus(status as ProjectStatus)}
          />
          {/* Priority */}
          <Select
            id="projectPriority"
            name="projectPriority"
            label="Priority"
            type="single"
            style={inputStyle}
            lableStyle={labelStyle}
            options={priorityOptions}
            value={projectPriority}
            onChange={(priority) =>
              setProjectPriority(priority as ProjectPriority)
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
            value={startDate}
            onChange={(startDate) => setStartDate(startDate as string)}
          />

          {/* Due Date */}
          <Input
            id="dueDate"
            name="dueDate"
            label="Due Date"
            lableStyle={labelStyle}
            style={inputStyle}
            type="date"
            value={dueDate}
            onChange={(dueDate) => setDueDate(dueDate as string)}
          />

          {/* Buttons */}
          <div className="flex justify-end gap-3 border-t border-gray-200 pt-4 md:col-span-2">
            <button
              type="button"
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
