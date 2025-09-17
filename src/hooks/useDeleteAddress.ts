import { useState } from "react";
import { useSelector } from "react-redux";
import { updateDoc, doc, arrayRemove } from "firebase/firestore"
import toast from "react-hot-toast";

import type { RootState } from "../redux/store";
import type { Address } from "../types/user.type";
import { db } from "../firebase/config";

const useDeleteAddress = () => {

  const [loading, setLoading] = useState<boolean>(false);

  const uid = useSelector((state: RootState) => state.user.uid)

  const delete_address = async (address: Address) => {
    setLoading(true);
    try {
        if(!uid){
            throw new Error("Unauthorized")
        }
        await updateDoc(doc(db, "users", uid), {
            addresses: arrayRemove(address)
        })
        toast.success("Address Deleted")
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error("Something went wrong")
      }
    } finally {
      setLoading(false);
    }
  };

  return { delete_address, loading };
};

export default useDeleteAddress;
