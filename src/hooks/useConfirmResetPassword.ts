import { useState } from "react";
import { confirmPasswordReset } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { auth } from "../firebase/config";

const useConfirmResetPassword = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  const confirm_reset_password = async (password: string, oobCode: string) => {
    setLoading(true);
    setError(null);
    try {
      await confirmPasswordReset(auth, oobCode, password);
      navigate("/login");
      toast.success("Password Changed");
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

  return { confirm_reset_password, loading, error };
};

export default useConfirmResetPassword;
