import { useState } from "react";
import { format } from "date-fns";
import { MdOutlineRefresh } from "react-icons/md";
import { ImSpinner2 } from "react-icons/im";

import useGetProducts from "../../hooks/useGetProducts";
import AdminProductView from "./AdminProductView";
import AdminProductDelete from "./AdminProductDelete";
import AdminProductReviews from "./AdminProductReviews";
import AdminProductAdd from "./AdminProductAdd";

const AdminProducts = () => {
  const [add, setAdd] = useState<boolean>(false);
  const [view, setView] = useState<{ id: string } | null>(null);
  const [showReviews, setShowReviews] = useState<{ id: string } | null>(null);
  const [deletes, setDelete] = useState<{
    id: string;
    productName: string;
  } | null>(null);

  const { products, get_products, loading } = useGetProducts();

  return (
    <div className="p-4 xl:ml-80">
      <nav className="block w-full max-w-full bg-transparent text-white shadow-none rounded-xl transition-all px-0 py-1">
        <div className="flex flex-col-reverse justify-between gap-6 md:flex-row md:items-center">
          <div className="capitalize">
            <nav aria-label="breadcrumb" className="w-max">
              <ol className="flex flex-wrap items-center w-full bg-opacity-60 rounded-md bg-transparent p-0 transition-all">
                <li className="flex items-center text-blue-gray-900 antialiased font-sans text-sm font-normal leading-normal cursor-pointer transition-colors duration-300 hover:text-light-blue-500">
                  <a href="#">
                    <p className="block antialiased font-sans text-sm leading-normal text-blue-900 font-normal opacity-50 transition-all hover:text-blue-500 hover:opacity-100">
                      dashboard
                    </p>
                  </a>
                  <span className="text-gray-500 text-sm antialiased font-sans font-normal leading-normal mx-2 pointer-events-none select-none">
                    /
                  </span>
                </li>
                <li className="flex items-center text-blue-900 antialiased font-sans text-sm font-normal leading-normal cursor-pointer transition-colors duration-300 hover:text-blue-500">
                  <p className="block antialiased font-sans text-sm leading-normal text-blue-gray-900 font-normal">
                    products
                  </p>
                </li>
              </ol>
            </nav>
            <h6 className="block antialiased tracking-normal font-sans text-base font-semibold leading-relaxed text-gray-900">
              products
            </h6>
          </div>
          <div className="flex items-center">
            <div className="mr-auto md:mr-4 md:w-56">
              <div className="w-full min-w-[200px] h-10">
                <input
                  className="peer w-full h-full bg-transparent text-gray-700 font-sans font-normal outline-0 focus:outline-0 disabled:bg-blue-gray-50 disabled:border-0 transition-all placeholder-shown:border placeholder-shown:border-blue-gray-200 placeholder-shown:border-t-blue-gray-200 border focus:border-2 text-sm px-3 py-2.5 rounded-[7px] border-blue-gray-200 focus:border-blue-500"
                  placeholder="Type Here"
                />
              </div>
            </div>
          </div>
        </div>
      </nav>
      <div className="mt-12">
        <div className="flex justify-end items-center gap-1 w-full">
          <button
            onClick={get_products}
            type="button"
            className="inline-flex items-center justify-center mr-2 mb-4 px-4 py-2 bg-indigo-600 border border-transparent rounded-md font-semibold capitalize text-white hover:bg-indigo-700 active:bg-indigo-700 focus:outline-none focus:border-indigo-700 focus:ring focus:ring-red-200 disabled:opacity-25 disabled:hover:bg-indigo-600 transition"
          >
            <MdOutlineRefresh className="text-2xl" />
          </button>
          <button
            onClick={() => setAdd(true)}
            type="button"
            className="inline-flex items-center justify-center mb-4 px-4 py-2 bg-red-600 border border-transparent rounded-md font-semibold capitalize text-white hover:bg-red-700 active:bg-red-700 focus:outline-none focus:border-red-700 focus:ring focus:ring-red-200 disabled:opacity-25 disabled:hover:bg-red-600 transition"
          >
            Add Product
          </button>
        </div>
        <table className="w-full">
          <thead>
            <tr className="text-md font-semibold tracking-wide text-left text-gray-900 bg-gray-100 uppercase border-b border-gray-600">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Images</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Created At</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {products.map((product) => (
              <tr key={product.uid} className="text-gray-700">
                <td className="px-4 py-3 border">
                  <div className="flex items-center text-sm">
                    <div>
                      <p className="font-semibold text-black">{product.name}</p>
                      <p className="text-xs text-gray-600">{product.uid}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 border">
                  <div className="flex items-center text-sm">
                    <div className="flex gap-2 relative w-8 h-8 mr-3 rounded-full">
                      {product.images.map((image) => (
                        <img
                          className="object-cover w-full h-full rounded"
                          src={image}
                          alt=""
                          loading="lazy"
                        />
                      ))}
                      <div
                        className="absolute inset-0 rounded-full shadow-inner"
                        aria-hidden="true"
                      ></div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs border">${product.price}</td>
                <td className="px-4 py-3 text-sm border">
                  {format(
                    product.createdAt?.toDate() || new Date(),
                    "dd/MM/yyyy"
                  )}
                </td>
                <td className="px-4 py-3 text-sm border">
                  <button
                    onClick={() => setShowReviews({ id: product.uid })}
                    type="button"
                    className="inline-flex items-center justify-center px-4 py-2 bg-slate-600 border border-transparent rounded-md font-semibold capitalize text-white hover:bg-slate-700 active:bg-slate-700 focus:outline-none focus:border-slate-700 focus:ring focus:ring-slate-200 disabled:opacity-25 disabled:hover:bg-slate-600 transition"
                  >
                    Reviews
                  </button>
                  <button
                    onClick={() => setView({ id: product.uid })}
                    type="button"
                    className="inline-flex items-center justify-center ml-2 px-4 py-2 bg-slate-600 border border-transparent rounded-md font-semibold capitalize text-white hover:bg-slate-700 active:bg-slate-700 focus:outline-none focus:border-slate-700 focus:ring focus:ring-slate-200 disabled:opacity-25 disabled:hover:bg-slate-600 transition"
                  >
                    View
                  </button>
                  <button
                    onClick={() =>
                      setDelete({ id: product.uid, productName: product.name })
                    }
                    type="button"
                    className="inline-flex items-center justify-center ml-2 px-4 py-2 bg-red-600 border border-transparent rounded-md font-semibold capitalize text-white hover:bg-red-700 active:bg-red-700 focus:outline-none focus:border-red-700 focus:ring focus:ring-red-200 disabled:opacity-25 disabled:hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {loading && (
          <div className="flex w-full items-center justify-center mt-8">
            <ImSpinner2 className="text-5xl animate-spin text-red-600" />
          </div>
        )}
      </div>
      {add && <AdminProductAdd setAdd={setAdd} />}
      {view && <AdminProductView uid={view.id} setView={setView} />}
      {deletes && (
        <AdminProductDelete
          uid={deletes.id}
          productName={deletes.productName}
          setDelete={setDelete}
        />
      )}
      {showReviews && (
        <AdminProductReviews
          uid={showReviews.id}
          setShowReviews={setShowReviews}
        />
      )}
    </div>
  );
};

export default AdminProducts;
