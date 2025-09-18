import { useState } from "react";
import {
  updatePassword,
  reauthenticateWithCredential,
  EmailAuthProvider,
} from "firebase/auth";

import { auth } from "../firebase/config";
import toast from "react-hot-toast";

const useChangePassword = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const change_password = async (oldPassword: string, newPassword: string) => {
    setLoading(true);
    setError(null);
    try {
      if (!auth.currentUser) {
        throw new Error("Unathorized");
      }
      const credential = EmailAuthProvider.credential(
        auth.currentUser.email || "",
        oldPassword
      );
      await reauthenticateWithCredential(auth.currentUser, credential)
        .then(async () => {
          if (!auth.currentUser) {
            throw new Error("Unauthorized");
          }
          await updatePassword(auth.currentUser, newPassword);
          toast.success("Password changed");
          setError(null);
        })
        .catch((error) => {
          throw new Error(error.message);
        });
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

  return { change_password, loading, error };
};

export default useChangePassword;
