import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";

import { closeUpdateProfileModal } from "../redux/slices/modalsSlice";
import useUpdateUsername from "../hooks/useUpdateUsername";
import useUpdateFullName from "../hooks/useUpdateFullName";
import type { RootState } from "../redux/store";

const UpdateProfileModal = () => {
  const user = useSelector((state: RootState) => state.user);

  const [username, setUsername] = useState<string>("");
  const [fullName, setFullName] = useState<string>("");

  const {
    update_username,
    loading: usernameUpdateLoading,
    error: usernameError,
  } = useUpdateUsername();
  const {
    update_fullname,
    loading: fullNameUpdateLoading,
    error: fullNameError,
  } = useUpdateFullName();

  const handleUpdateUsername = (e: React.ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    update_username(username);
  };
  const handleUpdateFullName = (e: React.ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    update_fullname(fullName);
  };

  const dispatch = useDispatch();

  useEffect(() => {
    if (user.username) {
      setUsername(user.username);
    }
    if (user.fullName) {
      setFullName(user.fullName);
    }
  }, [user]);

  return (
    <div
      data-dialog-backdrop="modal"
      data-dialog-backdrop-close="true"
      className="fixed inset-0 z-[999] grid h-screen w-full place-items-center 60/bg-black backdrop-blur-sm transition-opacity duration-300"
    >
      <div
        data-dialog="modal"
        className="relative m-4 p-4 min-w-[90%] max-w-[90%] md:min-w-[40%] md:max-w-[40%] rounded-lg bg-white shadow-sm"
      >
        <div className="flex shrink-0 items-center pb-4 text-2xl font-medium text-slate-800">
          Profile
        </div>
        <form className="mb-6" onSubmit={handleUpdateUsername}>
          <div className="mb-4">
            <label className="block mb-1" htmlFor="username">
              Username
            </label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              id="username"
              type="text"
              name="username"
              className="py-2 px-3 border border-gray-300 focus:border-red-300 focus:outline-none focus:ring focus:ring-red-200 focus:ring-opacity-50 rounded-md shadow-sm disabled:bg-gray-100 mt-1 block w-full"
            />
            {usernameError && (
              <span className="text-xs text-red-600 font-semibold font-stretch-extra-expanded">
                @{usernameError}
              </span>
            )}
          </div>
          <div className="mt-2">
            <button
              disabled={
                usernameUpdateLoading || username === user.username || !username
              }
              type="submit"
              className="w-full inline-flex items-center justify-center px-4 py-2 bg-red-600 border border-transparent rounded-md font-semibold capitalize text-white hover:bg-red-700 active:bg-red-700 focus:outline-none focus:border-red-700 focus:ring focus:ring-red-200 disabled:opacity-25 disabled:hover:bg-red-600 transition"
            >
              {usernameUpdateLoading ? "Loading" : "Update Username"}
            </button>
          </div>
        </form>
        <form onSubmit={handleUpdateFullName}>
          <div className="mb-4">
            <label className="block mb-1" htmlFor="fullName">
              Full Name
            </label>
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              id="fullName"
              type="text"
              name="fullName"
              className="py-2 px-3 border border-gray-300 focus:border-red-300 focus:outline-none focus:ring focus:ring-red-200 focus:ring-opacity-50 rounded-md shadow-sm disabled:bg-gray-100 mt-1 block w-full"
            />
            {fullNameError && (
              <span className="text-xs text-red-600 font-semibold font-stretch-extra-expanded">
                @{fullNameError}
              </span>
            )}
          </div>
          <div className="mt-2">
            <button
              disabled={
                fullNameUpdateLoading || fullName === user.fullName || !fullName
              }
              type="submit"
              className="w-full inline-flex items-center justify-center px-4 py-2 bg-red-600 border border-transparent rounded-md font-semibold capitalize text-white hover:bg-red-700 active:bg-red-700 focus:outline-none focus:border-red-700 focus:ring focus:ring-red-200 disabled:opacity-25 disabled:hover:bg-red-600 transition"
            >
              {fullNameUpdateLoading ? "Loading" : "Update Full Name"}
            </button>
          </div>
        </form>
        <div className="flex shrink-0 flex-wrap items-center pt-4 justify-end">
          <button
            onClick={() => dispatch(closeUpdateProfileModal())}
            data-dialog-close="true"
            className="rounded-md border border-transparent py-2 px-4 text-center text-sm transition-all text-slate-600 hover:bg-slate-100 focus:bg-slate-100 active:bg-slate-100 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
            type="button"
          >
            Close
          </button>
          {/* <button
            onClick={openAddAddress}
            disabled={disabled}
            data-dialog-close="true"
            className="rounded-md bg-red-500 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-red-600 focus:shadow-none active:bg-red-600 hover:bg-red-600 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none ml-2"
            type="button"
          >
            Add
          </button> */}
        </div>
      </div>
    </div>
  );
};

export default UpdateProfileModal;
