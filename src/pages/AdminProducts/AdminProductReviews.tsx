import { useEffect, useState } from "react";
import { db } from "../../firebase/config";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { ImSpinner2 } from "react-icons/im";

import type {
  DisplayReview,
  Review as ReviewType,
} from "../../types/product.type";
import Review from "../../components/Review";

type Props = {
  uid: string;
  setShowReviews: React.Dispatch<
    React.SetStateAction<{
      id: string;
    } | null>
  >;
};

const AdminProductReviews = ({ uid, setShowReviews }: Props) => {
  const [reviews, setReviews] = useState<DisplayReview[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const get_reviews = async () => {
      setLoading(true);
      try {
        if (!uid) {
          throw new Error("Product ID Required");
        }
        const q = query(
          collection(db, "reviews"),
          where("productId", "==", uid)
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
              ...(review as ReviewType),
            };
          })
        );
        setReviews(data);
      } catch (error) {
      } finally {
        setLoading(false);
      }
    };
    get_reviews();
  }, []);

  return (
    <div
      data-dialog-backdrop="modal"
      data-dialog-backdrop-close="true"
      className="fixed inset-0 z-[999] grid h-screen w-full place-items-center 60/bg-black backdrop-blur-sm transition-opacity duration-300"
    >
      <div
        data-dialog="modal"
        className="relative m-4 p-4 min-w-[90%] max-w-[90%] md:min-w-[40%] md:max-w-[40%] rounded-lg bg-white shadow-sm"
      >
        {loading ? (
          <div className="flex w-full items-center justify-center mt-8">
            <ImSpinner2 className="text-5xl animate-spin text-red-600" />
          </div>
        ) : reviews && reviews.length > 0 ? (
          <div className="flex flex-col justify-center items-center gap-2 h-[350px] overflow-y-auto">
            {reviews.map((review) => (
              <Review key={review.uid} {...review} />
            ))}
          </div>
        ) : (
          <div className="flex w-full items-center justify-center mt-8">
            <span className="text-slate-300 font-light text-2xl mb-4">
              No Reviews were added
            </span>
          </div>
        )}
        <div className="flex shrink-0 flex-wrap items-center pt-4 justify-end">
          <button
            onClick={() => setShowReviews(null)}
            data-dialog-close="true"
            className="rounded-md border border-transparent py-2 px-4 text-center text-sm transition-all text-slate-600 hover:bg-slate-100 focus:bg-slate-100 active:bg-slate-100 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
            type="button"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminProductReviews;
