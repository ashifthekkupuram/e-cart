import { useEffect, useState } from "react";
import { ImSpinner2 } from "react-icons/im";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { ReactStars } from "new-react-stars";
import { Timestamp } from "firebase/firestore";

import useGetProduct from "../hooks/useGetProduct";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import type { Rating } from "../types/product.type";
import useAddReview from "../hooks/useAddReview";
import useGetReview from "../hooks/useGetReview";
import useGetReviews from "../hooks/useGetReviews";
import Review from "../components/Review";
import useAddToCart from "../hooks/useAddToCart";

const ProductDetail = () => {
  const [reviewTitle, setReviewTitle] = useState<string>("");
  const [reviewDescription, setReviewDescription] = useState<string>("");
  const [reviewRating, setReviewRating] = useState<Rating>(1);
  const [averageRating, setAverageRating] = useState<Rating>(1);

  const [imageIndex, setImageIndex] = useState<number>(0);

  const { product, loading, error } = useGetProduct();
  const { add_review, loading: addReviewLoading } = useAddReview();
  const { loading: getReviewLoading } = useGetReview(
    setReviewTitle,
    setReviewDescription,
    setReviewRating
  );
  const {
    reviews,
    loading: getReviewsLoading,
    error: reviewsError,
  } = useGetReviews();
  const { add_to_cart, loading: AddToCartLoading } = useAddToCart();

  const uid = useSelector((state: RootState) => state.user.uid);

  const handleAddReview = (e: React.ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    add_review({
      title: reviewTitle,
      description: reviewDescription,
      rating: reviewRating,
      productId: product?.uid || "",
      userId: uid,
      createdAt: Timestamp.now(),
    });
  };

  useEffect(() => {
    const handleAverageRating = () => {
      const ratings = reviews.map((review) => {
        return review.rating;
      });
      const sum = ratings.reduce(
        (accumulator, currentValue) => accumulator + currentValue,
        0
      );
      const average = sum / reviews.length;
      setAverageRating(average as Rating);
    };
    handleAverageRating();
  }, [reviews]);

  return (
    <div className="max-w-[900px] mx-auto">
      {loading ? (
        <div className="flex w-full items-center justify-center mt-8">
          <ImSpinner2 className="text-5xl animate-spin text-red-600" />
        </div>
      ) : error ? (
        <div className="flex w-full items-center justify-center mt-8">
          <span className="text-red-600 font-light text-2xl">{error}</span>
        </div>
      ) : product ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
          <div className="flex flex-col md:flex-row -mx-4">
            <div className="md:flex-1 px-4">
              <div className="h-64 md:h-90 rounded-lg bg-gray-100 relative">
                <img
                  src={product.images[imageIndex]}
                  className="h-64 md:h-90 w-full rounded-lg bg-gray-100 transition"
                />
                <button
                  onClick={() =>
                    setImageIndex((prev) =>
                      prev === 0 ? product.images.length - 1 : prev - 1
                    )
                  }
                  className="absolute top-1/2 left-1 bg-white rounded-full flex justify-center items-center hover:bg-slate-100 p-1"
                >
                  <LuChevronLeft className="text-slate-300 text-2xl" />
                </button>
                <button
                  onClick={() =>
                    setImageIndex((prev) =>
                      prev === product.images.length - 1 ? 0 : prev + 1
                    )
                  }
                  className="absolute top-1/2 right-1 bg-white rounded-full flex justify-center items-center hover:bg-slate-100 p-1"
                >
                  <LuChevronRight className="text-slate-300 text-2xl" />
                </button>
                <div className="flex justify-center items-center gap-2 absolute bottom-1 right-1/2">
                  {product.images.map((_, index) => (
                    <div
                      key={index}
                      className={`${
                        !(index === imageIndex) && "animate-pulse"
                      } h-2 w-2 rounded-full bg-white`}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="md:flex-1 px-4">
              <h2 className="mb-2 leading-tight tracking-tight font-bold text-gray-800 text-2xl md:text-3xl">
                {product.name}
              </h2>

              <div className="flex items-center space-x-4 my-4">
                <div>
                  <div className="rounded-lg bg-gray-100 flex py-2 px-3">
                    <span className="text-red-400 mr-1 mt-1">$</span>
                    <span className="font-bold text-red-600 text-3xl">
                      {product.price}
                    </span>
                  </div>
                </div>
                {/* <div className="flex-1">
                  <p className="text-green-500 text-xl font-semibold">Save 12%</p>
                  <p className="text-gray-400 text-sm">Inclusive of all Taxes.</p>
                </div> */}
              </div>

              <p className="text-gray-500">{product.description}</p>
              <div className="flex flex-row justify-start items-center gap-1 text-slate-600 mt-2">
                <ReactStars size={18} value={averageRating} edit={false} /> (
                {reviews.length})
              </div>
              <div className="flex py-4 space-x-4">
                <button
                  disabled={AddToCartLoading}
                  onClick={() => add_to_cart(product)}
                  type="button"
                  className="h-14 px-6 py-2 font-semibold rounded-xl bg-red-600 hover:bg-red-700 text-white"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
          {uid && (
            <>
              <hr className="mt-4 text-slate-200 mb-4" />
              <div className="flex shrink-0 items-center pb-4 text-xl font-medium text-slate-800">
                Leave A Review
              </div>
              <form className="pb-4" onSubmit={handleAddReview}>
                <div className="mb-4">
                  <label className="block mb-1" htmlFor="reviewTitle">
                    Title
                  </label>
                  <input
                    value={reviewTitle}
                    onChange={(e) => setReviewTitle(e.target.value)}
                    id="reviewTitle"
                    type="text"
                    name="reviewTitle"
                    className="py-2 px-3 border border-gray-300 focus:border-red-300 focus:outline-none focus:ring focus:ring-red-200 focus:ring-opacity-50 rounded-md shadow-sm disabled:bg-gray-100 mt-1 block w-full"
                  />
                </div>
                <div className="mb-5">
                  <label
                    htmlFor="reviewDescription"
                    className="mb-3 block text-base font-medium text-[#07074D]"
                  >
                    Description
                  </label>
                  <textarea
                    value={reviewDescription}
                    onChange={(e) => setReviewDescription(e.target.value)}
                    rows={2}
                    name="reviewDescription"
                    id="reviewDescription"
                    className="w-full resize-none rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md"
                  ></textarea>
                </div>
                <div className="mb-3">
                  <label
                    htmlFor="rating"
                    className="mb-3 block text-base font-medium text-[#07074D]"
                  >
                    Rating
                  </label>
                  <ReactStars
                    className="-mt-4"
                    count={5}
                    value={reviewRating}
                    onChange={(newRating: number) =>
                      setReviewRating(newRating as Rating)
                    }
                    size={40}
                    half={false}
                  />
                </div>
                <div className="mb-5">
                  <button
                    disabled={
                      !reviewRating ||
                      !reviewDescription ||
                      addReviewLoading ||
                      getReviewLoading
                    }
                    type="submit"
                    className="w-full inline-flex items-center justify-center px-4 py-2 bg-red-600 border border-transparent rounded-md font-semibold capitalize text-white hover:bg-red-700 active:bg-red-700 focus:outline-none focus:border-red-700 focus:ring focus:ring-red-200 disabled:opacity-25 disabled:hover:bg-red-600 transition"
                  >
                    {addReviewLoading ? "Loading" : "Add"}
                  </button>
                </div>
              </form>
            </>
          )}
          <hr className="mt-4 text-slate-200 mb-4" />
          {getReviewsLoading ? (
            <div className="flex w-full items-center justify-center mt-8">
              <ImSpinner2 className="text-5xl animate-spin text-red-600" />
            </div>
          ) : reviewsError ? (
            <div className="flex w-full items-center justify-center mt-8 mb-4">
              <span className="text-red-600 font-light text-2xl">{error}</span>
            </div>
          ) : reviews && reviews.length > 0 ? (
            <div className="flex flex-col justify-center items-center gap-2">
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
        </div>
      ) : (
        <div className="flex w-full items-center justify-center mt-8">
          <span className="text-slate-300 font-light text-2xl">{error}</span>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
