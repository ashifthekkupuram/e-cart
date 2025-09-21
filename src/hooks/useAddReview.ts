import { useState } from "react";
import toast from "react-hot-toast";

import type { Review } from "../types/product.type";
import {
  addDoc,
  collection,
  doc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../firebase/config";

const useAddReview = () => {
  const [loading, setLoading] = useState<boolean>();

  const add_review = async (review: Review) => {
    setLoading(true);
    try {
      const q = query(
        collection(db, "reviews"),
        where("productId", "==", review.productId),
        where("userId", "==", review.userId)
      );
      const reviewAlreadyExist = await getDocs(q);
      if (reviewAlreadyExist.empty) {
        await addDoc(collection(db, "reviews"), review);
      } else {
        let updatingId;
        reviewAlreadyExist.docs.forEach((doc) => {
          updatingId = doc.id;
        });
        if (updatingId) {
          await updateDoc(doc(db, "reviews", updatingId), review);
        }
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

  return { add_review, loading };
};

export default useAddReview;
