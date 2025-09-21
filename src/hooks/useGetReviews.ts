import { useEffect, useState } from "react";
import type { DisplayReview, Review } from "../types/product.type";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { db } from "../firebase/config";

const useGetReviews = () => {
  const { productId } = useParams();
  const uid = useSelector((state: RootState) => state.user.uid);

  const [reviews, setReviews] = useState<DisplayReview[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const get_reviews = async () => {
      setLoading(true);
      setError(null);
      try {
        if (!productId) {
          throw new Error("Product ID Required");
        }
        const q = query(
          collection(db, "reviews"),
          where("productId", "==", productId)
        );
        const response = await getDocs(q);
        if (response.empty) {
          setReviews([]);
          throw new Error("Product ID Required");
        }
        const data: DisplayReview[] = await Promise.all(
          response.docs.map(async (d) => {
            const review = d.data();
            const user = await getDoc(doc(db, "users", review.userId));
            const userData = user.data();
            return {
              uid: d.id,
              userName: userData?.fullName || "No Name",
              ...(review as Review),
            };
          })
        );
        setReviews(data);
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
    get_reviews();
  }, [productId, uid]);

  return { reviews, loading, error };
};

export default useGetReviews;
