import { useState } from "react";
import { useSelector } from "react-redux";
import { doc, updateDoc } from "firebase/firestore";
import toast from "react-hot-toast";

import type { RootState } from "../redux/store";
import { db } from "../firebase/config";

const useUpdateFullName = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const uid = useSelector((state: RootState) => state.user.uid);

  const update_fullname = async (fullName: string) => {
    setLoading(true);
    setError(null);
    try {
      if (!uid) {
        throw new Error("Unauthorized");
      }
      if (!fullName) {
        throw new Error("Full name required");
      }
      await updateDoc(doc(db, "users", uid), {
        fullName,
      });
      setError(null);
      toast.success("Full Name changed");
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return { update_fullname, loading, error };
};

export default useUpdateFullName;
