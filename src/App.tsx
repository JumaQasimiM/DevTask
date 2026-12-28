import { Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/Login";
import Dashboard from "./features/dashboard/pages/dashboard";
import DashboardLayout from "./layouts/DashboardLayout";
import CreateProject from "./features/projects/pages/createProject";
import { ProjectDetail } from "./features/projects/pages/projectDetail";
import { Projects } from "./features/projects/pages/Projects";

import { ToastContainer, Bounce } from "react-toastify";
import { Tasks } from "./features/Task/pages/tasks";
import { CreateTask } from "./features/Task/pages/CreateTask";

function App() {
  return (
    <>
      <ToastContainer
        position="bottom-right"
        autoClose={2000}
        theme="colored"
        transition={Bounce}
      />
      <Routes>
        {/* public Route */}
        <Route path="/" element={<LoginPage />} />
        <Route path="/app" element={<DashboardLayout />}>
          <Route index element={<Navigate to={"dashboard"} replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/createproject" element={<CreateProject />} />
          <Route path="projects/:id" element={<ProjectDetail />} />
          <Route path="tasks" element={<Tasks />} />
          <Route path="tasks/createTask" element={<CreateTask />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
