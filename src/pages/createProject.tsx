import { Input } from "../features/projects/components/Input";

const CreateProject = () => {
  const labelStyle = "font-semibold text-gray-600";
  const inputStyle =
    "w-full outline outline-sky-800 py-2 px-3 rounded text-gray-700 focus:outline-2 focus:outline-sky-500";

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
          <div className="flex flex-col gap-2 md:col-span-2">
            <label htmlFor="title" className={labelStyle}>
              Project Title
            </label>
            <Input
              id="title"
              name="title"
              type="text"
              value=""
              style={inputStyle}
              placeholder="Project name"
            />
          </div>
          {/* Description */}
          <div className="flex flex-col gap-2 md:col-span-2">
            <label htmlFor="description" className={labelStyle}>
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={4}
              placeholder="Describe your project..."
              className={inputStyle}
            />
          </div>

          {/* Members */}
          <div className="flex flex-col gap-2">
            <label htmlFor="members" className={labelStyle}>
              Team Members
            </label>
            <select id="members" name="members" className={inputStyle} multiple>
              <option value="ali">Ali</option>
              <option value="mohammad">Mohammad</option>
              <option value="sara">Sara</option>
              <option value="martin">Martin</option>
              <option value="lukas">Lukas</option>
            </select>
            <p className="text-xs text-gray-500">
              Hold Ctrl (Windows) or Command (Mac) to select multiple members.
            </p>
          </div>
          {/* Technologies */}
          <div className="flex flex-col gap-2">
            <label htmlFor="technologies" className={labelStyle}>
              Technologies
            </label>
            <select
              id="technologies"
              name="technologies"
              className={inputStyle}
              multiple
            >
              <option value="html">HTML5,CSS</option>
              <option value="js">JavaScript</option>
              <option value="react">React js</option>
              <option value="spring">Spring</option>
            </select>
            <p className="text-xs text-gray-500">
              Hold Ctrl (Windows) or Command (Mac) to select multiple members.
            </p>
          </div>
          {/* project manager */}
          <div className="flex flex-col gap-2">
            <label htmlFor="projectManager" className={labelStyle}>
              Project Manager
            </label>
            <select
              name="projectManager"
              id="projectManager"
              className={inputStyle}
            >
              <option value="ali">Ali</option>
              <option value="lukas">Lukas</option>
              <option value="mh">Mohammad</option>
            </select>
          </div>
          {/* category */}
          <div className="flex flex-col gap-2">
            <label htmlFor="category" className={labelStyle}>
              Category
            </label>
            <select name="category" id="category" className={inputStyle}>
              <option value="web_ent">Web Entwickler</option>
              <option value="back_ent">BackEnd Entwickler</option>
              <option value="web_ent">Web Entwickler</option>
            </select>
          </div>
          {/* Status */}
          <div className="flex flex-col gap-2">
            <label htmlFor="status" className={labelStyle}>
              Status
            </label>
            <select id="status" name="status" className={inputStyle}>
              <option value="In Planung">In Planung</option>
              <option value="In Bearbeitung">In Bearbeitung</option>
              <option value="Abgeschlossen">Abgeschlossen</option>
              <option value="Pausiert">Pausiert</option>
            </select>
          </div>
          {/* Priority */}
          <div className="flex flex-col gap-2">
            <label htmlFor="priority" className={labelStyle}>
              Priority
            </label>
            <select id="priority" name="priority" className={inputStyle}>
              <option value="low">Low</option>
              <option value="high">High</option>
              <option value="midium">Midium</option>
            </select>
          </div>

          {/* Start Date */}
          <div className="flex flex-col gap-2">
            <label htmlFor="startDate" className={labelStyle}>
              Start Date
            </label>
            <input
              type="date"
              id="startDate"
              name="startDate"
              className={inputStyle}
              required
            />
          </div>

          {/* Due Date */}
          <div className="flex flex-col gap-2">
            <label htmlFor="dueDate" className={labelStyle}>
              Due Date
            </label>
            <input
              type="date"
              id="dueDate"
              name="dueDate"
              className={inputStyle}
              required
            />
          </div>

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
