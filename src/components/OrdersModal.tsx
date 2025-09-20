import { useDispatch } from "react-redux";
import { ImSpinner2 } from "react-icons/im";

import { closeOrdersModal } from "../redux/slices/modalsSlice";
import useGetOrders from "../hooks/useGetOrders";
import Order from "./Order";

const OrdersModal = () => {
  const dispatch = useDispatch();

  const { orders, loading, error } = useGetOrders();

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
          Orders
        </div>
        {loading ? (
          <div className="flex w-full items-center justify-center mt-8">
            <ImSpinner2 className="text-5xl animate-spin text-red-600" />
          </div>
        ) : error ? (
          <div className="flex w-full items-center justify-center mt-8">
            <span className="text-red-600 font-light text-2xl">{error}</span>
          </div>
        ) : orders.length > 0 ? (
          orders.map((order, index) => (
            <Order
              key={index}
              address={order.address}
              createdAt={order.createdAt}
              items={order.items}
              paymentType={order.paymentType}
              status={order.status}
              totalPrice={order.totalPrice}
              userId={order.userId}
              uid={order.uid}
            />
          ))
        ) : (
          <div className="flex w-full items-center justify-center mt-8">
            <span className="text-slate-600 font-light text-2xl">
              No Orders added
            </span>
          </div>
        )}
        <div className="flex shrink-0 flex-wrap items-center pt-4 justify-end">
          <button
            onClick={() => dispatch(closeOrdersModal())}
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

export default OrdersModal;
