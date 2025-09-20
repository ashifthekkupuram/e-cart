import { format } from "date-fns";
import { ImSpinner2 } from "react-icons/im";

import useGetOrder from "../hooks/useGetOrder";

const HEADINGS = ["Name", "Quantity", "Price per Item", "Total Price"];

const OrderDetail = () => {
  const { order, loading, error } = useGetOrder();

  return (
    <div className="max-w-[720px] mx-auto">
      {loading ? (
        <div className="flex w-full items-center justify-center mt-8">
          <ImSpinner2 className="text-5xl animate-spin text-red-600" />
        </div>
      ) : error ? (
        <div className="flex w-full items-center justify-center mt-8">
          <span className="text-red-600 font-light text-2xl">{error}</span>
        </div>
      ) : order ? (
        <>
          <h2 className="mt-15 mb-3 text-left text-2xl font-semibold text-slate-400">
            OrderID: <span className="text-slate-500">{order?.uid}</span>
          </h2>
          <table className="w-full text-sm text-left rtl:text-right text-gray-500 mb-4">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                {HEADINGS.map((heading) => (
                  <th scope="col" className="px-6 py-3" key={heading}>
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {order?.items &&
                order?.items.map((item) => (
                  <tr
                    className="bg-white border-b border-gray-200"
                    key={item.productId}
                  >
                    <td
                      scope="row"
                      className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap"
                    >
                      {item.productName}
                    </td>
                    <td
                      scope="row"
                      className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap"
                    >
                      {item.quantity}
                    </td>
                    <td
                      scope="row"
                      className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap"
                    >
                      {item.price}
                    </td>
                    <td
                      scope="row"
                      className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap"
                    >
                      {item.totalPrice}
                    </td>
                  </tr>
                ))}
            </tbody>
            <tfoot className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th colSpan={1} scope="col" className="px-6 py-3 text-start">
                  Time:{" "}
                  {format(
                    order?.createdAt.toDate() || new Date(),
                    "d MMM yyyy K:mm aaa"
                  )}
                </th>
                <th colSpan={1} scope="col" className="px-6 py-3 text-start">
                  Payment Type: {order?.paymentType}
                </th>
                <th colSpan={1} scope="col" className="px-6 py-3 text-end">
                  STATUS:{" "}
                  <span
                    className={`${
                      order?.status === "PENDING"
                        ? "text-gray-700"
                        : order?.status === "DELIVERED"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {order?.status}
                  </span>
                </th>
                <th colSpan={1} scope="col" className="px-6 py-3 text-end">
                  Total Price: {order?.totalPrice}
                </th>
              </tr>
            </tfoot>
          </table>
        </>
      ) : (
        <div className="flex w-full items-center justify-center mt-8">
          <span className="text-slate-300 font-light text-2xl">{error}</span>
        </div>
      )}
    </div>
  );
};

export default OrderDetail;
