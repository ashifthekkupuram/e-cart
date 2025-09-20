import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import type { DisplayOrder } from "../types/order.type";
import type { RootState } from "../redux/store";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/config";

const useGetOrder = () => {
  const { orderId } = useParams();

  const [order, setOrder] = useState<DisplayOrder | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const uid = useSelector((state: RootState) => state.user.uid);

  useEffect(() => {
    const get_order = async () => {
      setLoading(true);
      setError(null);
      try {
        if (!uid) {
          throw new Error("Unauthorized");
        }
        if (!orderId) {
          throw new Error("Order ID Required");
        }
        const response = await getDoc(doc(db, "orders", orderId));
        if (!response.exists()) {
          throw new Error("Order don't exist");
        }
        const order: DisplayOrder = {
          ...response.data(),
          uid: response.id,
        } as DisplayOrder;
        if (!(order.userId === uid)) {
          throw new Error("Unauthorized");
        }
        setOrder(order);
        setError(null);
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
    get_order();
  }, [orderId]);

  return { order, loading, error };
};

export default useGetOrder;
