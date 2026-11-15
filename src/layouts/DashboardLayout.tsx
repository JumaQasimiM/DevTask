import { Outlet } from "react-router-dom";
import Sidebar from "../features/dashboard/components/Sidebar";
import Header from "../features/dashboard/components/Header";

const DashboardLayout = () => {
  return (
    <div className="min-h-screen w-full ">
      {/* sidebar */}
      <Sidebar />
      {/* main content */}
      <div className="md:ml-64">
        {/* header */}
        <Header />
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
