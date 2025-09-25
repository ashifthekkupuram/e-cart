import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { ImSpinner2 } from "react-icons/im";

import { db } from "../../firebase/config";
import type { Product } from "../../types/product.type";

type Props = {
  uid: string;
  setView: React.Dispatch<
    React.SetStateAction<{
      id: string;
    } | null>
  >;
};

const AdminProductView = ({ uid, setView }: Props) => {
  const [product, setProduct] = useState<Product | null>();
  const [loading, setLoading] = useState<boolean>(false);
  const [imageIndex, setImageIndex] = useState<number>(0);

  useEffect(() => {
    const getProduct = async () => {
      setLoading(true);
      try {
        const response = await getDoc(doc(db, "products", uid));

        if (response.exists()) {
          setProduct(response.data() as Product);
        }
      } catch (error) {
      } finally {
        setLoading(false);
      }
    };
    getProduct();
  }, [uid]);

  return (
    <div
      data-dialog-backdrop="modal"
      data-dialog-backdrop-close="true"
      className="fixed inset-0 z-[999] grid h-screen w-full place-items-center 60/bg-black backdrop-blur-sm transition-opacity duration-300"
    >
      <div
        data-dialog="modal"
        className="relative m-4 p-4 min-w-[90%] max-w-[90%] md:min-w-[60%] md:max-w-[60%] rounded-lg bg-white shadow-sm"
      >
        {product && (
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
                {/* <div className="flex flex-row justify-start items-center gap-1 text-slate-600 mt-2">
                            <ReactStars size={18} value={averageRating} edit={false} /> (
                            {reviews.length})
                          </div> */}
              </div>
            </div>
          </div>
        )}
        {loading && (
          <div className="flex w-full items-center justify-center mt-8">
            <ImSpinner2 className="text-5xl animate-spin text-red-600" />
          </div>
        )}
        <div className="flex shrink-0 flex-wrap items-center pt-4 justify-end">
          <button
            onClick={() => setView(null)}
            data-dialog-close="true"
            className="rounded-md border border-transparent py-2 px-4 text-center text-sm transition-all text-slate-600 hover:bg-slate-100 focus:bg-slate-100 active:bg-slate-100 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
            type="button"
          >
            Close
          </button>
          {/* <button
                    onClick={openAddAddress}
                    disabled={disabled}
                    data-dialog-close="true"
                    className="rounded-md bg-red-500 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-red-600 focus:shadow-none active:bg-red-600 hover:bg-red-600 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none ml-2"
                    type="button"
                  >
                    Add
                  </button> */}
        </div>
      </div>
    </div>
  );
};

export default AdminProductView;
