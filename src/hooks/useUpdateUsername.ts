import { useState } from "react";
import { useSelector } from "react-redux";
import {
  collection,
  doc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import toast from "react-hot-toast";

import type { RootState } from "../redux/store";
import { db } from "../firebase/config";

const useUpdateUsername = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const uid = useSelector((state: RootState) => state.user.uid);

  const update_username = async (username: string) => {
    setLoading(true);
    setError(null);
    try {
      if (!uid) {
        throw new Error("Unauthorized");
      }
      if (!username) {
        throw new Error("Username required");
      }
      const usernameCheckQuery = query(
        collection(db, "users"),
        where("username", "==", username)
      );
      const usernameExist = await getDocs(usernameCheckQuery);
      if (!usernameExist.empty) {
        throw new Error("Username already exist");
      }
      await updateDoc(doc(db, "users", uid), {
        username: username,
      });
      setError(null);
      toast.success("Username changed");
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

  return { update_username, loading, error };
};

export default useUpdateUsername;
