import { Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/Login";
import Dashboard from "./pages/dashboard";
import Projects from "./pages/Projects";
import DashboardLayout from "./layouts/DashboardLayout";
import CreateProject from "./pages/createProject";

function App() {
  return (
    <Routes>
      {/* public Route */}
      <Route path="/" element={<LoginPage />} />
      <Route path="/app" element={<DashboardLayout />}>
        <Route index element={<Navigate to={"dashboard"} replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/createproject" element={<CreateProject />} />
      </Route>
    </Routes>
  );
}

export default App;
