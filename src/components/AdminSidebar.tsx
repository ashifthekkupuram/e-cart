import AdminSidebarItem from "./AdminSidebarItem";
import useLogout from "../hooks/useLogout";

import {
  MdOutlineGroup,
  MdOutlineDashboard,
  MdOutlineHome,
  MdOutlineLogout,
  MdOutlineShoppingBag,
  MdOutlineShoppingCart,
} from "react-icons/md";

const AdminSidebar = () => {
  const { logout } = useLogout();

  return (
    <aside className="bg-gradient-to-br from-red-500 to-red-600 -translate-x-80 fixed inset-0 z-50 my-4 ml-4 h-[calc(100vh-32px)] w-72 rounded-xl transition-transform duration-300 xl:translate-x-0">
      <div className="relative border-b border-white/20">
        <a className="flex items-center gap-4 py-6 px-8" href="#/">
          <h6 className="block antialiased tracking-normal font-sans text-base font-semibold leading-relaxed text-white">
            E-Cart Admin Dashboard
          </h6>
        </a>
      </div>
      <div className="m-4">
        <ul className="mb-4 flex flex-col gap-1">
          <AdminSidebarItem name="dashboard" url="/admin/dashboard">
            {" "}
            <MdOutlineDashboard className="text-2xl" />{" "}
          </AdminSidebarItem>
          <AdminSidebarItem name="orders" url="/admin/orders">
            {" "}
            <MdOutlineShoppingCart className="text-2xl" />{" "}
          </AdminSidebarItem>
          <AdminSidebarItem name="products" url="/admin/products">
            {" "}
            <MdOutlineShoppingBag className="text-2xl" />{" "}
          </AdminSidebarItem>
          <AdminSidebarItem name="users" url="/admin/users">
            {" "}
            <MdOutlineGroup className="text-2xl" />{" "}
          </AdminSidebarItem>
        </ul>
        <ul className="mb-4 flex flex-col gap-1">
          <li className="mx-3.5 mt-4 mb-2">
            <p className="block antialiased font-sans text-sm leading-normal text-white font-black uppercase opacity-75">
              Others
            </p>
          </li>
          <AdminSidebarItem name="Home" url="/home">
            {" "}
            <MdOutlineHome className="text-2xl" />{" "}
          </AdminSidebarItem>
          <AdminSidebarItem
            name="Logout"
            url="/logout"
            onClick={() => logout()}
          >
            {" "}
            <MdOutlineLogout className="text-2xl" />{" "}
          </AdminSidebarItem>
        </ul>
      </div>
    </aside>
  );
};

export default AdminSidebar;
