import toast from "react-hot-toast";
import { deleteDoc, doc } from "firebase/firestore";

import { db } from "../firebase/config";
import { useState } from "react";

const useDeleteProduct = () => {
  const [loading, setLoading] = useState<boolean>(false);

  const delete_product = async (
    uid: string,
    setDelete: React.Dispatch<
      React.SetStateAction<{
        id: string;
        productName: string;
      } | null>
    >
  ) => {
    setLoading(true);
    try {
      await deleteDoc(doc(db, "products", uid));

      toast.success("Product Deleted");

      setDelete(null);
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

  return { delete_product, loading };
};

export default useDeleteProduct;
