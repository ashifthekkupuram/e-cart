import { useState } from "react";
import { signOut } from "firebase/auth";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";

import { auth } from "../firebase/config";
import { removeCart } from "../redux/slices/cartSlice";
import { logout as clearAuth } from "../redux/slices/userSlice";

const useLogout = () => {
  const [loading, setLoading] = useState<boolean>(false);

  const dispatch = useDispatch();

  const logout = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      dispatch(clearAuth());
      dispatch(removeCart());
      toast.success("Logged out");
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return { logout, loading };
};

export default useLogout;
