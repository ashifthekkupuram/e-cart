import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import {
  doc,
  setDoc,
  serverTimestamp,
  query,
  collection,
  where,
  getDocs,
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { auth, db } from "../firebase/config";

const useRegister = () => {
  const [loading, setLoading] = useState<boolean>();
  const [error, setError] = useState<string | null>();

  const navigate = useNavigate();

  const register = async (
    email: string,
    username: string,
    fullName: string,
    password: string
  ) => {
    setLoading(true);
    setError(null);
    try {
      const usernameExist = await getDocs(
        query(collection(db, "users"), where("username", "==", username))
      );

      if (!usernameExist.empty) {
        throw new Error("Username already exist!");
      }

      const response = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const userRef = doc(db, "users", response.user.uid);
      const orderRef = doc(db, "orders", response.user.uid);
      const cartRef = doc(db, "carts", response.user.uid);

      const user = setDoc(userRef, {
        uid: response.user.uid,
        email: response.user.email,
        fullName: fullName,
        username: username,
        admin: false,
        createdAt: serverTimestamp(),
      });

      const order = setDoc(orderRef, {
        orders: [],
      });

      const cart = setDoc(cartRef, {
        cart: [],
      });

      await Promise.all([user, order, cart]);

      toast.success("Logged in");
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

  return { register, loading, error };
};

export default useRegister;
