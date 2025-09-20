import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import type { DisplayOrder } from "../types/order.type";
import type { RootState } from "../redux/store";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";

const useGetOrders = () => {
  const [orders, setOrders] = useState<DisplayOrder[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const uid = useSelector((state: RootState) => state.user.uid);

  useEffect(() => {
    const get_orders = async () => {
      setLoading(true);
      setError(null);
      try {
        if (!uid) {
          throw new Error("Unauthorized");
        }
        const q = query(collection(db, "orders"), where("userId", "==", uid));
        const response = await getDocs(q);
        if (response.empty) {
          throw new Error("There are no orders has been made");
        }
        const orders: DisplayOrder[] = [];
        response.docs.forEach((doc) => {
          orders.push({ ...doc.data(), uid: doc.id } as DisplayOrder);
        });
        setOrders(orders);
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
    get_orders();
  }, [uid]);

  return { orders, loading, error };
};

export default useGetOrders;
