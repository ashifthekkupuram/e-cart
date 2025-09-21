import { useNavigate } from "react-router-dom";

import useAddToCart from "../hooks/useAddToCart";
import type { Product as ProductType } from "../types/product.type";

const Product = (Props: ProductType) => {
  const { add_to_cart, loading } = useAddToCart();

  const navigate = useNavigate()

  const redirectToDetail = () => {
    navigate(`/product/${Props.uid}`)
  }

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-lg mx-auto">
      <img
        onClick={redirectToDetail}
        className="object-cover w-full rounded-md h-72 xl:h-80"
        src={Props.images[0]}
        alt={Props.name}
      />
      <h4 onClick={redirectToDetail} className="mt-2 text-lg font-medium text-gray-700">{Props.name}</h4>
      <p className="text-blue-500">${Props.price}</p>

      <button
        onClick={() => add_to_cart(Props)}
        disabled={loading}
        className="flex items-center justify-center w-full px-2 py-2 mt-4 font-medium tracking-wide text-white capitalize transition-colors duration-200 transform bg-red-500 rounded-md hover:bg-red-600 focus:outline-none focus:bg-red-600"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 mx-1"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
        </svg>
        <span className="mx-1">Add to cart</span>
      </button>
    </div>
  );
};

export default Product;
