import { useState } from "react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { doc, getDoc, updateDoc } from "firebase/firestore";

import type { Product } from "../types/product.type";
import type { RootState } from "../redux/store";
import { db } from "../firebase/config";
import type { CartItem } from "../types/cart.type";

const useAddToCart = () => {
  const [loading, setLoading] = useState<boolean>(false);

  const uid = useSelector((state: RootState) => state.user.uid);

  const add_to_cart = async (item: Product) => {
    setLoading(true);
    try {
      if (!uid) {
        throw new Error("Unauthorized");
      }
      if (!item) {
        throw new Error("Item needed");
      }
      const cartRef = doc(db, "carts", uid);
      const response = await getDoc(cartRef);
      if (!response.exists()) {
        throw new Error("Cart not found");
      }
      const cart = response.data();
      let alreadyInTheCart = false;
      const newCart = cart.cart.map((cartItem: CartItem) => {
        if (cartItem.productId === item.uid) {
          ++cartItem.quantity;
          const newItemTotalPrice = cartItem.totalPrice + item.price;
          cartItem.totalPrice = Number(newItemTotalPrice.toFixed(2));
          alreadyInTheCart = true;
          return cartItem;
        }
        return cartItem;
      });
      if (!alreadyInTheCart) {
        newCart.push({
          productId: item.uid,
          image: item.images[0],
          productName: item.name,
          price: item.price,
          quantity: 1,
          totalPrice: Number(item.price.toFixed(2)),
        });
      }
      const newTotalPrice = cart.totalPrice + item.price;
      await updateDoc(cartRef, {
        totalPrice: Number(newTotalPrice.toFixed(2)),
        cart: newCart,
      });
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

  return { add_to_cart, loading };
};

export default useAddToCart;
