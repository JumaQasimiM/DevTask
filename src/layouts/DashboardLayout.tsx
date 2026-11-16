import { Outlet } from "react-router-dom";
import Sidebar from "../features/dashboard/components/Sidebar";
import Header from "../features/dashboard/components/Header";

const DashboardLayout = () => {
  return (
    <div className="flex ">
      {/* sidebar */}
      <Sidebar />

      {/* main content */}
      <div className="w-full min-w-0">
        {/* header */}
        <Header />

        <main className="p-3">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
