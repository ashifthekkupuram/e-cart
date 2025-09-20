import { format } from "date-fns";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import type { DisplayOrder } from "../types/order.type";
import { closeOrdersModal } from "../redux/slices/modalsSlice";

const Order = (Props: DisplayOrder) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const redirectToDetails = () => {
    dispatch(closeOrdersModal());
    navigate(`/order/${Props.uid}`);
  };

  return (
    <div className="flex flex-col justify-center items-center bg-slate-100 w-full rounded mb-2 py-2 px-2">
      <div className="flex justify-between items-start w-full text-slate-500 text-sm mb-3">
        <span>orderId: {Props.uid}</span>
        <span
          className={`${
            Props.status === "PENDING"
              ? "text-gray-700"
              : Props.status === "DELIVERED"
              ? "text-green-600"
              : "text-red-600"
          } font-bold`}
        >
          {Props.status}
        </span>
      </div>
      <div className="flex justify-between items-start w-full text-slate-700 text-sm">
        <span>
          {Props.items.length} Items order at{" "}
          {format(Props.createdAt.toDate(), "d MMM, yyyy K:mm aaa")}
        </span>
        <button
          onClick={redirectToDetails}
          className="text-blue-500 hover:underline cursor-pointer"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default Order;
