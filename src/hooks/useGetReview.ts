import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import type { RootState } from "../redux/store";
import toast from "react-hot-toast";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase/config";
import type { Rating } from "../types/product.type";

const useGetReview = (
  setTitle: React.Dispatch<React.SetStateAction<string>>,
  setDescription: React.Dispatch<React.SetStateAction<string>>,
  setRating: React.Dispatch<React.SetStateAction<Rating>>
) => {
  const { productId } = useParams();

  const uid = useSelector((state: RootState) => state.user.uid);

  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const get_review = async () => {
      setLoading(true);
      try {
        if (uid && productId) {
          const q = query(
            collection(db, "reviews"),
            where("productId", "==", productId),
            where("userId", "==", uid)
          );
          const response = await getDocs(q);
          if (!response.empty) {
            response.docs.forEach((doc) => {
              const review = doc.data();
              setTitle(review.title);
              setDescription(review.description);
              setRating(review.rating);
            });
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
    get_review();
  }, [productId]);

  return { loading };
};

export default useGetReview;
