import { useState } from "react";
import { format } from "date-fns";
import toast from "react-hot-toast";

import type { AdminOrder, status } from "../../types/order.type";
import { db } from "../../firebase/config";
import { doc, updateDoc } from "firebase/firestore";

type PropsType = AdminOrder & {
  setViewOrder: React.Dispatch<React.SetStateAction<AdminOrder | null>>;
};
const ORDER_ITEM_HEADINGS = [
  "Name",
  "Quantity",
  "Price per Item",
  "Total Price",
];
const OTHER_DETAIL_HEADINGS = [
  "Order ID",
  "User Email",
  "User Name",
  "Order Created At",
];

const AdminOrderView = (Props: PropsType) => {
  const [status, setStatus] = useState<status>(Props.status);
  const [paid, setPaid] = useState<boolean>(Props.paid);
  const [loading, setLoading] = useState<boolean>(false);

  const updateStatus = async () => {
    setLoading(true);
    try {
      await updateDoc(doc(db, "orders", Props.uid), {
        status: status,
        paid: paid,
      });

      Props.setViewOrder({ ...Props, status: status, paid: paid });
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
        <div className="flex shrink-0 items-center pb-4 text-xl font-medium text-slate-800">
          Orders
        </div>
        <div className="flex justify-end items-center gap-2 w-full mb-4">
          <div className="flex justify-center gap-1">
            <input
              defaultChecked={Props.paid}
              checked={paid}
              onChange={(e) => setPaid(e.target.checked)}
              type="checkbox"
            />{" "}
            <label htmlFor="">PAID</label>
          </div>
          <select
            defaultValue={Props.status}
            value={status}
            onChange={(e) => setStatus(e.target.value as status)}
            name="selectedFruit"
            className="py-2 px-3 border border-gray-300 focus:border-red-300 focus:outline-none focus:ring focus:ring-red-200 focus:ring-opacity-50 rounded-md shadow-sm disabled:bg-gray-100 block"
          >
            <option value="PENDING">PENDING</option>
            <option value="CANCELLED">CANCELLED</option>
            <option value="DELIVERED">DELIVERED</option>
          </select>
          <button
            disabled={
              (status === Props.status && paid === Props.paid) || loading
            }
            onClick={updateStatus}
            type="button"
            className="inline-flex items-center justify-center mr-2 px-4 py-2 bg-indigo-600 border border-transparent rounded-md font-semibold capitalize text-white hover:bg-indigo-700 active:bg-indigo-700 focus:outline-none focus:border-indigo-700 focus:ring focus:ring-red-200 disabled:opacity-25 disabled:hover:bg-indigo-600 transition"
          >
            {loading ? "Loading..." : "Update"}
          </button>
        </div>

        <table className="w-full text-sm text-left rtl:text-right text-gray-500 mb-4">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50">
            {OTHER_DETAIL_HEADINGS.map((heading) => (
              <th scope="col" className="px-6 py-3" key={heading}>
                {heading}
              </th>
            ))}
          </thead>
          <tbody>
            <tr
              className="bg-white border-b border-gray-200"
              key={Props.userId}
            >
              <td
                scope="row"
                className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap"
              >
                {Props.uid}
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center text-sm">
                  <div className="relative w-8 h-8 mr-3 rounded-full">
                    <img
                      className="object-cover w-full h-full rounded-full"
                      src="https://static.vecteezy.com/system/resources/previews/005/544/718/non_2x/profile-icon-design-free-vector.jpg"
                      alt=""
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-0 rounded-full shadow-inner"
                      aria-hidden="true"
                    ></div>
                  </div>
                  <div>
                    <p className="font-semibold text-black">
                      {Props.userFullName}
                    </p>
                    <p className="text-xs text-gray-600">@{Props.userId}</p>
                  </div>
                </div>
              </td>
              <td
                scope="row"
                className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap"
              >
                {Props.userFullName}
              </td>
              <th colSpan={1} scope="col" className="px-6 py-3 text-start">
                Time:{" "}
                {format(
                  Props.createdAt.toDate() || new Date(),
                  "d MMM yyyy K:mm aaa"
                )}
              </th>
            </tr>
          </tbody>
        </table>
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 mb-4">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50">
            <tr>
              {ORDER_ITEM_HEADINGS.map((heading) => (
                <th scope="col" className="px-6 py-3" key={heading}>
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Props.items &&
              Props.items.map((item) => (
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
                Payment Type: {Props.paymentType}
              </th>
              <th colSpan={1} scope="col" className="px-6 py-3 text-end">
                STATUS:{" "}
                <span
                  className={`px-2 py-1 font-semibold leading-tight rounded-sm ${
                    Props.status === "DELIVERED"
                      ? " text-green-700 bg-green-100"
                      : Props.status === "CANCELLED"
                      ? "text-red-800 bg-red-100"
                      : "text-gray-800 bg-gray-100"
                  }`}
                >
                  {Props.status}
                </span>
              </th>
              <th colSpan={1} scope="col" className="px-6 py-3 text-end">
                PAID:{" "}
                <span
                  className={`px-2 py-1 font-semibold leading-tight rounded-sm ${
                    Props.paid
                      ? "text-green-700 bg-green-100"
                      : "text-red-800 bg-red-100"
                  }`}
                >
                  {Props.paid ? "PAID" : "NOT PAID"}
                </span>
              </th>
              <th colSpan={1} scope="col" className="px-6 py-3 text-end">
                Total Price: {Props.totalPrice}
              </th>
            </tr>
          </tfoot>
        </table>
        <p className="bg-slate-100 p-2 rounded">
          <span className="font-bold">Address : </span>
          {Props.address.fullName}, {Props.address.addressLine1},{" "}
          {Props.address.addressLine2 && `${Props.address.addressLine2},`}{" "}
          {Props.address.town}, {Props.address.state}, PIN: {Props.address.pin},
          Phone Number: {Props.address.phoneNumber}
        </p>
        <div className="flex shrink-0 flex-wrap items-center pt-4 justify-end">
          <button
            onClick={() => Props.setViewOrder(null)}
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

export default AdminOrderView;
