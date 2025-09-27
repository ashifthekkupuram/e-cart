import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { format } from "date-fns";
import { onSnapshot, doc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

// Icons
import { LuUser } from "react-icons/lu";
import { LuLogOut } from "react-icons/lu";
import { LuMegaphone } from "react-icons/lu";
import { LuFile } from "react-icons/lu";
import { LuLock } from "react-icons/lu";

import type { RootState } from "../redux/store";
import AddressesModal from "../components/AddressesModal";
import {
  openAddressesModal,
  openChangePasswordModal,
  openUpdateProfileModal,
  openOrdersModal,
} from "../redux/slices/modalsSlice";
import { setAuth } from "../redux/slices/userSlice";
import { db } from "../firebase/config";
import UpdateProfileModal from "../components/UpdateProfileModal";
import useLogout from "../hooks/useLogout";
import ChangePasswordModal from "../components/ChangePasswordModal";
import OrdersModal from "../components/OrdersModal";

const Profile = () => {
  const user = useSelector((state: RootState) => state.user);
  const modals = useSelector((state: RootState) => state.modals);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { logout, loading: logoutLoading } = useLogout();

  useEffect(() => {
    const unsubscribe = onSnapshot(
      doc(db, "users", user.uid),
      (currentUser) => {
        if (!currentUser.exists()) {
          return;
        }
        const updatedUser = currentUser.data();
        dispatch(
          setAuth({
            email: updatedUser.email,
            username: updatedUser.username,
            fullName: updatedUser.fullName,
            uid: updatedUser.uid,
            admin: updatedUser.admin,
            addresses: updatedUser.addresses,
            createdAt: updatedUser.createdAt,
          })
        );
      }
    );

    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <>
      <div className="h-full flex flex-col bg-gray-100 shadow-xl">
        <div className="ml-3 h-7 flex justify-end items-center"></div>
        <div className="bg-red-500 shadow-lg pb-3 rounded-b-3xl">
          <div className="flex  rounded-b-3xl bg-gray-100  space-y-5 flex-col items-center py-7">
            <img
              className="h-28 w-28 rounded-full"
              src="https://static.vecteezy.com/system/resources/previews/005/544/718/non_2x/profile-icon-design-free-vector.jpg"
              alt="User"
            />
            <a href="#">
              {" "}
              <span className="text-h1">{user.fullName}</span>
            </a>
          </div>
          <div className="grid px-7 py-2  items-center justify-around grid-cols-2 gap-4 divide-x divide-solid text-white">
            <div className="col-span-3 flex flex-col items-center ">
              <span className="text-2xl font-bold ">Joined At</span>
              <span className="text-lg font-medium 0">
                {format(user.createdAt?.toDate() || new Date(), "MM/dd/yyyy")}
              </span>
            </div>
            {/* <div className="col-span-1 px-3 flex flex-col items-center ">
              <span className="text-2xl font-bold ">Free</span>
              <span className="text-lg font-medium">Plan</span>
            </div> */}
            {/* <div className="col-span-1 px-3 flex flex-col items-center ">
            <span className="text-2xl font-bold ">546</span>
            <span className="text-lg font-medium">Puntos</span>
          </div> */}
          </div>
        </div>

        <div className="grid rounded-2xl divide-y divide-dashed hover:divide-solid  justify-evenly bg-gray-50 dark:bg-gray-300 m-3 mt-10 grid-cols-3">
          <div className="col-span-1 p-3 mt-3">
            <div className="flex flex-col items-center justify-center">
              <button
                onClick={() => dispatch(openUpdateProfileModal())}
                className="flex flex-col justify-center items-center tr-300 text-gray-500 hover:text-black"
              >
                <LuUser className="text-5xl" />
                <span className="text-lg font-medium">Profile</span>
              </button>
            </div>
          </div>
          <div className="col-span-1 p-3 mt-3">
            <div className="flex flex-col items-center justify-center">
              <button
                onClick={() => dispatch(openOrdersModal())}
                className="flex flex-col justify-center items-center tr-300 text-gray-500 hover:text-black"
              >
                <LuFile className="text-5xl" />
                <span className="text-lg font-medium">Orders</span>
              </button>
            </div>
          </div>
          <div className="col-span-1 p-3 mt-3">
            <div className="flex flex-col items-center justify-center">
              <button
                onClick={() => dispatch(openAddressesModal())}
                className="flex flex-col justify-center items-center tr-300 text-gray-500 hover:text-black"
              >
                <LuMegaphone className="text-5xl" />
                <span className="text-lg font-medium">Addresses</span>
              </button>
            </div>
          </div>
          <div className="col-span-1 p-3 mt-3">
            <div className="flex flex-col items-center justify-center">
              <button
                onClick={() => dispatch(openChangePasswordModal())}
                className="flex flex-col justify-center items-center tr-300 text-gray-500 hover:text-black"
              >
                <LuLock className="text-5xl" />
                <span className="text-lg font-medium">Change Password</span>
              </button>
            </div>
          </div>

          <div className="col-span-2 bg-red-50 p-3 pt-6">
            <div className="flex  flex-col items-center justify-center">
              <button
                disabled={logoutLoading}
                onClick={() => logout()}
                className="flex flex-col justify-center items-center tr-300 text-gray-500 hover:text-black"
              >
                <LuLogOut className="text-5xl" />
                <span className="text-lg font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>

        {user.admin && (
          <div className="flex mx-auto mt-3 w-100 ">
            <button>
              {" "}
              <button
                onClick={() => navigate("/admin/dashboard")}
                className="p-2 shadow-lg tr-300 w-100 font-medium  bg-red-500 rounded-md hover:bg-red-600 text-gray-50"
              >
                Admin Dashboard
              </button>
            </button>
          </div>
        )}
      </div>
      {modals.addressesModal && <AddressesModal />}
      {modals.updateProfileModal && <UpdateProfileModal />}
      {modals.changePasswordModal && <ChangePasswordModal />}
      {modals.ordersModal && <OrdersModal />}
    </>
  );
};

export default Profile;
