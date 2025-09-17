import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { updateDoc, doc, arrayUnion } from "firebase/firestore"
import toast from "react-hot-toast";

import type { RootState } from "../redux/store";
import type { Address } from "../types/user.type";
import { db } from "../firebase/config";

const useAddAddress = () => {

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const uid = useSelector((state: RootState) => state.user.uid)

  const navigate = useNavigate()

  const add_address = async (address: Address) => {
    setLoading(true);
    setError(null);
    try {
        if(!uid){
            throw new Error("Unauthorized")
        }
        await updateDoc(doc(db, "users", uid), {
            addresses: arrayUnion(address)
        })
        navigate("/profile")
        toast.success("Address Added")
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

  return { add_address, loading, error };
};

export default useAddAddress;
