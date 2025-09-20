import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { closeMakeOrderModal } from "../redux/slices/modalsSlice";
import type { RootState } from "../redux/store";
import type { Address } from "../types/user.type";
import useMakeOrder from "../hooks/useMakeOrder";

const HEADINGS = ["Name", "Quantity", "Price per Item", "Total Price"];

const MakeOrderModal = () => {
  const [paymentType, setPaymentType] = useState<"COD">("COD");
  const [address, setAddress] = useState<Address | null>(null);

  const cart = useSelector((state: RootState) => state.cart);
  const addresses = useSelector((state: RootState) => state.user.addresses);

  const { make_order, loading } = useMakeOrder();

  const handleSubmit = () => {
    make_order(address, paymentType);
  };

  const dispatch = useDispatch();

  const disabled = !paymentType || !address || loading;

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
        <div className="flex shrink-0 items-center pb-4 text-xl font-medium text-slate-800">
          Make Order
        </div>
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
            {cart.cart &&
              cart.cart.map((item) => (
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
              <th colSpan={4} scope="col" className="px-6 py-3 text-end">
                Total Price: {cart.totalPrice}
              </th>
            </tr>
          </tfoot>
        </table>
        <div className="mb-4">
          <label className="block mb-1" htmlFor="addresses">
            Address
          </label>
          {addresses.map((address) => (
            <div className="flex justify-center items-center gap-2 float-left mb-1">
              <input
                onClick={() => setAddress(address)}
                type="radio"
                name="addresses"
              />
              <label className="text-sm">
                {" "}
                {address.fullName}, {address.addressLine1},{" "}
                {address.addressLine2 && `${address.addressLine2},`}{" "}
                {address.state}, {address.town}, PIN: {address.pin}, Phone
                Number: {address.phoneNumber}
              </label>
              <br></br>
            </div>
          ))}
        </div>
        <div>
          <label className="block mb-1" htmlFor="paymentType">
            Payment Type
          </label>
          <select
            onChange={(e) => setPaymentType(e.target.value as "COD")}
            className="py-2 px-3 border border-gray-300 focus:border-red-300 focus:outline-none focus:ring focus:ring-red-200 focus:ring-opacity-50 rounded-md shadow-sm disabled:bg-gray-100 mt-1 block"
            name="paymentType"
            id="paymentType"
          >
            <option value="COD">COD</option>
          </select>
        </div>
        <div className="flex shrink-0 flex-wrap items-center pt-4 justify-end">
          <button
            onClick={() => dispatch(closeMakeOrderModal())}
            data-dialog-close="true"
            className="rounded-md border border-transparent py-2 px-4 text-center text-sm transition-all text-slate-600 hover:bg-slate-100 focus:bg-slate-100 active:bg-slate-100 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
            type="button"
          >
            Close
          </button>
          <button
            onClick={handleSubmit}
            disabled={disabled}
            data-dialog-close="true"
            className="rounded-md bg-red-500 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-red-600 focus:shadow-none active:bg-red-600 hover:bg-red-600 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none ml-2"
            type="button"
          >
            {loading ? "Loading..." : "Order"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MakeOrderModal;
