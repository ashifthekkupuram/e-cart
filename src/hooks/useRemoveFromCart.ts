import { useState } from "react";
import { useSelector } from "react-redux";
import { doc, updateDoc, arrayRemove, getDoc } from "firebase/firestore";
import toast from "react-hot-toast";

import type { RootState } from "../redux/store";
import { db } from "../firebase/config";
import type { CartItem } from "../types/cart.type";

const useRemoveFromCart = () => {
  const [loading, setLoading] = useState<boolean>(false);

  const uid = useSelector((state: RootState) => state.user.uid);

  const remove_to_cart = async (productId: string) => {
    setLoading(true);
    try {
      if (!uid) {
        throw new Error("Unauthorized");
      }
      if (!productId) {
        throw new Error("Product ID needed");
      }
      const cartRef = doc(db, "carts", uid);

      const response = await getDoc(cartRef);
      if (!response.exists()) {
        throw new Error("Cart not found");
      }
      const cart = response.data();
      let cartItemToDelete: CartItem | undefined;
      cart.cart.map((cartItem: CartItem) => {
        if (cartItem.productId === productId) {
          cartItemToDelete = cartItem;
        }
      });
      if (cartItemToDelete) {
        const newTotalPrice = cart.totalPrice - cartItemToDelete.totalPrice;
        await updateDoc(cartRef, {
          cart: arrayRemove(cartItemToDelete),
          totalPrice: Number(newTotalPrice.toFixed(2)),
        });
      }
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
  return { remove_to_cart, loading };
};

export default useRemoveFromCart;
