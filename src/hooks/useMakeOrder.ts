import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  addDoc,
  collection,
  doc,
  Timestamp,
  updateDoc,
} from "firebase/firestore";
import toast from "react-hot-toast";

import type { Order, paymentType } from "../types/order.type";
import type { RootState } from "../redux/store";
import type { Address } from "../types/user.type";
import { db } from "../firebase/config";
import { closeMakeOrderModal } from "../redux/slices/modalsSlice";

const useMakeOrder = () => {
  const [loading, setLoading] = useState<boolean>(false);

  const uid = useSelector((state: RootState) => state.user.uid);
  const cart = useSelector((state: RootState) => state.cart);

  const dispatch = useDispatch();

  const make_order = async (
    address: Address | null,
    paymentType: paymentType
  ) => {
    setLoading(true);
    try {
      if (!uid) {
        throw new Error("Unauthorized");
      }
      if (!address) {
        throw new Error("No Address has been added");
      }
      if (!cart.cart) {
        throw new Error("No items to order");
      }
      const order: Order = {
        items: cart.cart,
        address: address,
        totalPrice: cart.totalPrice,
        paymentType: paymentType,
        status: "PENDING",
        paid: false,
        paymentReference: null,
        createdAt: Timestamp.now(),
        userId: uid,
      };
      await addDoc(collection(db, "orders"), order);
      await updateDoc(doc(db, "carts", uid), {
        cart: [],
        totalPrice: 0,
      });
      dispatch(closeMakeOrderModal());
      toast.success("Order has been made");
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

  return { make_order, loading };
};

export default useMakeOrder;
