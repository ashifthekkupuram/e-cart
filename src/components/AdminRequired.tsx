import { Outlet, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import AdminSidebar from "./AdminSidebar";

const AdminRequired = () => {
  const admin = useSelector((state: RootState) => state.user.admin);

  return admin ? (
    <div className="min-h-screen bg-gray-50/50">
      <AdminSidebar />
      <Outlet />
    </div>
  ) : (
    <Navigate to="/home" />
  );
};

export default AdminRequired;
